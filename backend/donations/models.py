
import uuid

from django.db import models


class Donation(models.Model):

    FREQUENCY_CHOICES = [
        ('one-time', 'One-time'),
        ('monthly', 'Monthly'),
    ]

    PURPOSE_CHOICES = [
        ('general', 'General Support'),
        ('empowerment', "Women's Empowerment"),
        ('outreach', 'Community Outreach'),
        ('mentorship', 'Mentorship and Skills Development'),
        ('gbv', 'GBV Awareness and Prevention'),
    ]

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('successful', 'Successful'),
        ('failed', 'Failed'),
        ('cancelled', 'Cancelled'),
    ]

    donor_name = models.CharField(max_length=150)
    donor_email = models.EmailField()
    donor_phone = models.CharField(max_length=20)

    amount = models.PositiveIntegerField()

    frequency = models.CharField(
        max_length=20,
        choices=FREQUENCY_CHOICES,
        default='one-time'
    )

    purpose = models.CharField(
        max_length=30,
        choices=PURPOSE_CHOICES,
        default='general'
    )

    payment_status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    checkout_request_id = models.CharField(
        max_length=100,
        blank=True,
        null=True,
        unique=True
    )

    # Private token used to protect payment-status requests.
    status_token = models.UUIDField(
        default=uuid.uuid4,
        unique=True,
        editable=False
    )

    merchant_request_id = models.CharField(
        max_length=100,
        blank=True,
        null=True
    )

    mpesa_receipt_number = models.CharField(
        max_length=50,
        blank=True,
        null=True,
        unique=True
    )

    result_description = models.TextField(
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.donor_name} - KSh {self.amount}"
