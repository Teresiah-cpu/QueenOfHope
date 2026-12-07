
import logging
import secrets
from decimal import Decimal, InvalidOperation

from django.db import transaction
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import Donation
from .serializers import DonationSerializer
from .services.mpesa import (
    initiate_stk_push,
    query_stk_push,
    normalize_phone_number,
)


logger = logging.getLogger(__name__)


# 1. CREATE DONATION

@api_view(['POST'])
def create_donation(request):

    logger.info("CREATE DONATION ENDPOINT HIT")

    serializer = DonationSerializer(data=request.data)

    if serializer.is_valid():

        donation = serializer.save()

        logger.info(
            "Donation created successfully. Donation ID: %s",
            donation.id
        )

        return Response(
            {
                "success": True,
                "message": "Donation details received successfully.",
                "donation_id": donation.id,
                "status_token": str(donation.status_token),
                "payment_status": donation.payment_status,
            },
            status=status.HTTP_201_CREATED
        )

    logger.warning(
        "Donation validation failed: %s",
        serializer.errors
    )

    return Response(
        {
            "success": False,
            "errors": serializer.errors,
        },
        status=status.HTTP_400_BAD_REQUEST
    )


# 2. INITIATE M-PESA STK PUSH

@api_view(['POST'])
def start_donation_payment(request, donation_id):

    logger.info(
        "STK PUSH ENDPOINT HIT - Donation ID: %s",
        donation_id
    )

    donation = get_object_or_404(Donation, id=donation_id)

    # Prevent duplicate payment prompts.
    if donation.checkout_request_id:

        logger.warning(
            "Duplicate STK request blocked for donation %s",
            donation.id
        )

        return Response({
            "success": False,
            "message": (
                "An M-Pesa payment request has already been "
                "initiated for this donation."
            ),
            "payment_status": donation.payment_status,
        }, status=status.HTTP_409_CONFLICT)

    if donation.payment_status != "pending":

        logger.warning(
            "Payment unavailable for donation %s",
            donation.id
        )

        return Response({
            "success": False,
            "message": "This donation is not available for payment.",
        }, status=status.HTTP_400_BAD_REQUEST)

    try:

        logger.info(
            "STARTING STK PUSH - Donation ID: %s",
            donation.id
        )

        mpesa_response = initiate_stk_push(
            amount=donation.amount,
            phone_number=donation.donor_phone,
            donation_id=donation.id,
        )

        # Log safe response fields only.
        logger.info(
            "DARAJA RESPONSE - Donation ID: %s | "
            "ResponseCode: %s | ResponseDescription: %s | "
            "CustomerMessage: %s | Checkout ID received: %s",
            donation.id,
            mpesa_response.get("ResponseCode"),
            mpesa_response.get("ResponseDescription"),
            mpesa_response.get("CustomerMessage"),
            bool(mpesa_response.get("CheckoutRequestID")),
        )

        if str(mpesa_response.get("ResponseCode")) != "0":

            donation.payment_status = "failed"

            donation.result_description = mpesa_response.get(
                "ResponseDescription",
                "Safaricom rejected the payment request."
            )

            donation.save()

            logger.error(
                "Safaricom rejected STK Push for donation %s",
                donation.id
            )

            return Response({
                "success": False,
                "message": "Safaricom could not initiate the payment.",
                "details": donation.result_description,
            }, status=status.HTTP_400_BAD_REQUEST)

        checkout_id = mpesa_response.get("CheckoutRequestID")
        merchant_id = mpesa_response.get("MerchantRequestID")

        if not checkout_id:

            logger.error(
                "No CheckoutRequestID returned for donation %s",
                donation.id
            )

            return Response({
                "success": False,
                "message": (
                    "Safaricom did not return a checkout reference. "
                    "Please check the payment request before retrying."
                ),
            }, status=status.HTTP_502_BAD_GATEWAY)

        donation.checkout_request_id = checkout_id
        donation.merchant_request_id = merchant_id

        donation.result_description = mpesa_response.get(
            "ResponseDescription",
            "STK Push request accepted."
        )

        donation.save()

        logger.info(
            "STK PUSH ACCEPTED - Donation ID: %s",
            donation.id
        )

        return Response({
            "success": True,
            "message": "M-Pesa payment prompt sent successfully.",
            "donation_id": donation.id,
            "checkout_request_id": checkout_id,
            "payment_status": donation.payment_status,
            "customer_message": mpesa_response.get("CustomerMessage"),
        }, status=status.HTTP_200_OK)

    except (ValueError, ConnectionError) as error:

        logger.exception(
            "Could not initiate M-Pesa payment for donation %s",
            donation.id
        )

        return Response({
            "success": False,
            "message": str(error),
        }, status=status.HTTP_400_BAD_REQUEST)

    except Exception:

        logger.exception(
            "Unexpected STK Push error for donation %s",
            donation.id
        )

        return Response({
            "success": False,
            "message": "An unexpected error occurred while initiating payment.",
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


# 3. M-PESA CALLBACK AND SAFARICOM VERIFICATION

@api_view(['POST'])
@permission_classes([AllowAny])
def mpesa_callback(request):

    """
    Receive the M-Pesa callback and independently query
    Safaricom before updating the donation status.

    A callback by itself is not treated as proof of payment.
    """

    try:

        callback = request.data.get(
            "Body", {}
        ).get("stkCallback", {})

        checkout_id = callback.get("CheckoutRequestID")
        merchant_id = callback.get("MerchantRequestID")
        callback_result_code = callback.get("ResultCode")
        callback_description = callback.get("ResultDesc", "")

        if not checkout_id or callback_result_code is None:

            return Response({
                "ResultCode": 1,
                "ResultDesc": "Invalid callback data."
            }, status=status.HTTP_400_BAD_REQUEST)

        donation = Donation.objects.filter(
            checkout_request_id=checkout_id
        ).first()

        if donation is None:

            logger.warning(
                "No donation found for incoming M-Pesa callback."
            )

            return Response({
                "ResultCode": 0,
                "ResultDesc": "Callback received."
            })

        if (
            donation.merchant_request_id
            and donation.merchant_request_id != merchant_id
        ):

            logger.warning(
                "Merchant request mismatch for donation %s",
                donation.id
            )

            return Response({
                "ResultCode": 1,
                "ResultDesc": "Merchant reference mismatch."
            }, status=status.HTTP_400_BAD_REQUEST)

        if donation.payment_status in ["successful", "failed"]:

            return Response({
                "ResultCode": 0,
                "ResultDesc": "Transaction already processed."
            })

        logger.info(
            "Verifying M-Pesa callback for donation %s",
            donation.id
        )

        mpesa_verification = query_stk_push(checkout_id)

        verified_checkout_id = mpesa_verification.get(
            "CheckoutRequestID"
        )

        verified_merchant_id = mpesa_verification.get(
            "MerchantRequestID"
        )

        verified_result_code = mpesa_verification.get(
            "ResultCode"
        )

        if verified_checkout_id != checkout_id:

            logger.error(
                "Checkout reference mismatch for donation %s",
                donation.id
            )

            return Response({
                "ResultCode": 0,
                "ResultDesc": (
                    "Verification reference mismatch. "
                    "Donation remains pending."
                )
            })

        if (
            donation.merchant_request_id
            and verified_merchant_id != donation.merchant_request_id
        ):

            logger.error(
                "Safaricom merchant reference mismatch for donation %s",
                donation.id
            )

            return Response({
                "ResultCode": 0,
                "ResultDesc": (
                    "Merchant verification mismatch. "
                    "Donation remains pending."
                )
            })

        if verified_result_code is None:

            logger.info(
                "Transaction verification still pending for donation %s",
                donation.id
            )

            return Response({
                "ResultCode": 0,
                "ResultDesc": "Transaction verification pending."
            })

        if str(callback_result_code) != str(verified_result_code):

            logger.error(
                "Callback and Safaricom result mismatch for donation %s",
                donation.id
            )

            return Response({
                "ResultCode": 0,
                "ResultDesc": (
                    "Transaction result mismatch. "
                    "Donation remains pending."
                )
            })

        with transaction.atomic():

            donation = Donation.objects.select_for_update().get(
                id=donation.id
            )

            if donation.payment_status in ["successful", "failed"]:

                return Response({
                    "ResultCode": 0,
                    "ResultDesc": "Transaction already processed."
                })

            if str(verified_result_code) == "0":

                metadata_items = callback.get(
                    "CallbackMetadata", {}
                ).get("Item", [])

                metadata = {
                    item.get("Name"): item.get("Value")
                    for item in metadata_items
                }

                receipt = metadata.get("MpesaReceiptNumber")
                amount = metadata.get("Amount")
                phone = metadata.get("PhoneNumber")

                if not receipt or amount is None or phone is None:

                    logger.error(
                        "Payment metadata incomplete for donation %s",
                        donation.id
                    )

                    return Response({
                        "ResultCode": 0,
                        "ResultDesc": (
                            "Payment metadata incomplete. "
                            "Donation remains pending."
                        )
                    })

                try:

                    callback_amount = Decimal(str(amount))

                except (InvalidOperation, TypeError, ValueError):

                    return Response({
                        "ResultCode": 0,
                        "ResultDesc": (
                            "Invalid payment amount. "
                            "Donation remains pending."
                        )
                    })

                if callback_amount != Decimal(donation.amount):

                    logger.error(
                        "Amount mismatch for donation %s",
                        donation.id
                    )

                    return Response({
                        "ResultCode": 0,
                        "ResultDesc": (
                            "Payment amount mismatch. "
                            "Donation remains pending."
                        )
                    })

                callback_phone = normalize_phone_number(phone)

                donation_phone = normalize_phone_number(
                    donation.donor_phone
                )

                if callback_phone != donation_phone:

                    logger.error(
                        "Phone number mismatch for donation %s",
                        donation.id
                    )

                    return Response({
                        "ResultCode": 0,
                        "ResultDesc": (
                            "Payment phone number mismatch. "
                            "Donation remains pending."
                        )
                    })

                receipt_exists = Donation.objects.filter(
                    mpesa_receipt_number=receipt
                ).exclude(id=donation.id).exists()

                if receipt_exists:

                    logger.error(
                        "Duplicate M-Pesa receipt detected."
                    )

                    return Response({
                        "ResultCode": 0,
                        "ResultDesc": (
                            "Duplicate receipt detected. "
                            "Donation remains pending."
                        )
                    })

                donation.payment_status = "successful"
                donation.mpesa_receipt_number = receipt

                donation.result_description = (
                    mpesa_verification.get(
                        "ResultDesc",
                        "Safaricom confirmed the transaction."
                    )
                )

            else:

                donation.payment_status = "failed"

                donation.result_description = (
                    mpesa_verification.get(
                        "ResultDesc",
                        callback_description
                    )
                )

            donation.save()

        logger.info(
            "M-Pesa callback processed for donation %s. Status: %s",
            donation.id,
            donation.payment_status
        )

        return Response({
            "ResultCode": 0,
            "ResultDesc": "Transaction verification processed."
        })

    except (ValueError, ConnectionError):

        logger.exception(
            "Safaricom verification failed during callback processing."
        )

        return Response({
            "ResultCode": 0,
            "ResultDesc": (
                "Verification temporarily unavailable. "
                "Donation remains pending."
            )
        })

    except Exception:

        logger.exception(
            "Unexpected error processing M-Pesa callback."
        )

        return Response({
            "ResultCode": 1,
            "ResultDesc": "Callback processing error."
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)


# 4. SECURE DONATION PAYMENT STATUS

@api_view(['GET'])
@permission_classes([AllowAny])
def donation_payment_status(request):

    checkout_id = request.query_params.get(
        "checkout_request_id"
    )

    supplied_token = request.query_params.get(
        "status_token"
    )

    if not checkout_id or not supplied_token:

        return Response({
            "success": False,
            "message": (
                "Checkout Request ID and security token are required."
            )
        }, status=status.HTTP_400_BAD_REQUEST)

    donation = Donation.objects.filter(
        checkout_request_id=checkout_id
    ).first()

    if donation is None:

        return Response({
            "success": False,
            "message": "Donation transaction not found."
        }, status=status.HTTP_404_NOT_FOUND)

    if not secrets.compare_digest(
        str(donation.status_token),
        str(supplied_token)
    ):

        return Response({
            "success": False,
            "message": "Invalid payment verification credentials."
        }, status=status.HTTP_403_FORBIDDEN)

    return Response({
        "success": True,
        "donation_id": donation.id,
        "amount": donation.amount,
        "payment_status": donation.payment_status,
        "mpesa_receipt_number": donation.mpesa_receipt_number,
        "result_description": donation.result_description,
    }, status=status.HTTP_200_OK)
