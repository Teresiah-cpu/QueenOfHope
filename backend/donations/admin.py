
from django.contrib import admin

# Import the Donation model that will be managed through Django Admin.
from .models import Donation


# Register the Donation model so authorized administrators can view donation records.
@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):

    # Choose the donation details displayed in the main administration table.
    # This makes it easier to identify donors and review their payment information.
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

    # Add filters to help administrators find donations using specific criteria.
    # For example, administrators can view only successful or pending payments.
    list_filter = (
        'payment_status',
        'frequency',
        'purpose',
        'created_at',
    )

    # Allow administrators to search donation records using donor details
    # and the M-Pesa receipt number.
    search_fields = (
        'donor_name',
        'donor_email',
        'donor_phone',
        'mpesa_receipt_number',
    )

    # Make donation information read-only in the administration form.
    # This protects submitted donation details and payment records from accidental editing.
    # The status_token is intentionally not displayed because it is a private security token.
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

    # Display the newest donation records before older records.
    ordering = ('-created_at',)

    # Prevent administrators from manually creating donation records.
    # Donations should be created through the existing website donation form.
    def has_add_permission(self, request):
        return False

    # Prevent administrators from deleting donation records through Django Admin.
    # This helps preserve donation history and payment records for accountability.
    def has_delete_permission(self, request, obj=None):
        return False
