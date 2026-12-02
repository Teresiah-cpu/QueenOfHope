
from django.contrib import admin
from .models import Donation


@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):

    list_display = (
        'donor_name',
        'donor_email',
        'donor_phone',
        'amount',
        'frequency',
        'purpose',
        'payment_status',
        'mpesa_receipt_number',
        'created_at',
    )

    list_filter = (
        'payment_status',
        'frequency',
        'purpose',
        'created_at',
    )

    search_fields = (
        'donor_name',
        'donor_email',
        'donor_phone',
        'mpesa_receipt_number',
    )

    readonly_fields = (
        'id',
        'donor_name',
        'donor_email',
        'donor_phone',
        'amount',
        'frequency',
        'purpose',
        'payment_status',
        'checkout_request_id',
        'merchant_request_id',
        'mpesa_receipt_number',
        'result_description',
        'created_at',
        'updated_at',
    )

    ordering = ('-created_at',)

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
