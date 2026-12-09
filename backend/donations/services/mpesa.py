
import requests
import base64

from datetime import datetime
from zoneinfo import ZoneInfo

from django.conf import settings


def normalize_phone_number(phone):
    """
    Convert Kenyan phone numbers into the
    format Safaricom expects: 2547XXXXXXXX.
    """
    phone = str(phone).strip().replace(" ", "").replace("-", "")

    if phone.startswith("+254"):
        phone = phone[1:]

    elif phone.startswith("0"):
        phone = "254" + phone[1:]

    if not phone.startswith("254") or len(phone) != 12:
        raise ValueError("Enter a valid Kenyan phone number.")

    if not phone.isdigit() or phone[3] not in ("7", "1"):
        raise ValueError("Enter a valid Kenyan mobile number.")

    return phone


def generate_mpesa_password():
    """
    Generate the password required by the
    M-Pesa STK Push API.
    """
    shortcode = settings.MPESA_SHORTCODE
    passkey = settings.MPESA_PASSKEY

    if not shortcode or not passkey:
        raise ValueError("M-Pesa shortcode or passkey is missing.")

    timestamp = datetime.now(
        ZoneInfo("Africa/Nairobi")
    ).strftime("%Y%m%d%H%M%S")

    password_string = f"{shortcode}{passkey}{timestamp}"

    password = base64.b64encode(
        password_string.encode("utf-8")
    ).decode("utf-8")

    return password, timestamp


def handle_daraja_error(message, error):
    """
    Extract useful error details returned by Safaricom.
    """
    response = error.response

    if response is not None:
        try:
            data = response.json()

            error_details = (
                data.get("errorMessage")
                or data.get("ResponseDescription")
                or data.get("message")
                or data.get("error")
                or "No additional error details provided."
            )

        except ValueError:
            error_details = "Safaricom returned an unreadable response."

        raise ConnectionError(
            f"{message} "
            f"HTTP status: {response.status_code}. "
            f"Safaricom response: {error_details}"
        ) from error

    raise ConnectionError(
        f"{message} Network error: {error}"
    ) from error


def initiate_stk_push(amount, phone_number, donation_id):
    """
    Send an STK Push request to Safaricom.
    """
    callback_url = getattr(
        settings, "MPESA_CALLBACK_URL", None
    )

    if not callback_url or not callback_url.startswith("https://"):
        raise ValueError(
            "A valid HTTPS M-Pesa callback URL is required."
        )

    phone = normalize_phone_number(phone_number)

    if not isinstance(amount, int) or amount <= 0:
        raise ValueError("Amount must be a positive whole number.")

    access_token = get_access_token()

    password, timestamp = generate_mpesa_password()

    url = (
        f"{get_mpesa_base_url()}"
        "/mpesa/stkpush/v1/processrequest"
    )

    payload = {
        "BusinessShortCode": settings.MPESA_SHORTCODE,
        "Password": password,
        "Timestamp": timestamp,
        "TransactionType": "CustomerPayBillOnline",
        "Amount": amount,
        "PartyA": phone,
        "PartyB": settings.MPESA_SHORTCODE,
        "PhoneNumber": phone,
        "CallBackURL": callback_url,
        "AccountReference": f"QOH{donation_id}",
        "TransactionDesc": "Queen of Hope Donation",
    }

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }

    try:
        response = requests.post(
            url,
            json=payload,
            headers=headers,
            timeout=30,
        )

        response.raise_for_status()

        return response.json()

    except requests.RequestException as error:
        handle_daraja_error(
            "Unable to send the M-Pesa payment request.",
            error,
        )


def query_stk_push(checkout_request_id):
    """
    Ask Safaricom for the status of an STK Push transaction.
    This function does not update the donation record.
    """
    if not checkout_request_id:
        raise ValueError("Checkout Request ID is required.")

    access_token = get_access_token()

    password, timestamp = generate_mpesa_password()

    url = (
        f"{get_mpesa_base_url()}"
        "/mpesa/stkpushquery/v1/query"
    )

    payload = {
        "BusinessShortCode": settings.MPESA_SHORTCODE,
        "Password": password,
        "Timestamp": timestamp,
        "CheckoutRequestID": checkout_request_id,
    }

    headers = {
        "Authorization": f"Bearer {access_token}",
        "Content-Type": "application/json",
    }

    try:
        response = requests.post(
            url,
            json=payload,
            headers=headers,
            timeout=30,
        )

        response.raise_for_status()

        return response.json()

    except requests.RequestException as error:
        handle_daraja_error(
            "Unable to verify the M-Pesa transaction with Safaricom.",
            error,
        )


def get_mpesa_base_url():
    """
    Return the correct Daraja API URL
    depending on the selected environment.
    """
    if settings.MPESA_ENVIRONMENT == "sandbox":
        return "https://sandbox.safaricom.co.ke"

    return "https://api.safaricom.co.ke"


def get_access_token():
    """
    Authenticate with Safaricom Daraja
    and return an access token.
    """
    if not settings.MPESA_CONSUMER_KEY:
        raise ValueError("M-Pesa Consumer Key is missing.")

    if not settings.MPESA_CONSUMER_SECRET:
        raise ValueError("M-Pesa Consumer Secret is missing.")

    url = (
        f"{get_mpesa_base_url()}"
        "/oauth/v1/generate?grant_type=client_credentials"
    )

    try:
        response = requests.get(
            url,
            auth=(
                settings.MPESA_CONSUMER_KEY,
                settings.MPESA_CONSUMER_SECRET,
            ),
            timeout=30,
        )

        response.raise_for_status()

        data = response.json()

        access_token = data.get("access_token")

        if not access_token:
            raise ValueError(
                "Safaricom did not return an access token."
            )

        return access_token

    except requests.RequestException as error:
        handle_daraja_error(
            "Unable to authenticate with Safaricom Daraja.",
            error,
        )
