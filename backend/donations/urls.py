from django.urls import path
from . import views

urlpatterns = [
    # Create a donation
    path(
        'create/',
        views.create_donation,
        name='create_donation'
    ),

    # Initiate M-Pesa STK Push
    path(
        '<int:donation_id>/stk-push/',
        views.start_donation_payment,
        name='start_donation_payment'
    ),

    # Receive M-Pesa callback
    path(
        'payment-callback/',
        views.mpesa_callback,
        name='mpesa_callback'
    ),

    # Check donation payment status
    path(
        'payment-status/',
        views.donation_payment_status,
        name='donation_payment_status'
    ),
]