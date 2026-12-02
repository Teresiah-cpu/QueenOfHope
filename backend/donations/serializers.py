
from rest_framework import serializers
from .models import Donation


class DonationSerializer(serializers.ModelSerializer):

    class Meta:
        model = Donation

        fields = [
            'id',
            'donor_name',
            'donor_email',
            'donor_phone',
            'amount',
            'frequency',
            'purpose',
            'payment_status',
            'created_at',
        ]

        read_only_fields = [
            'id',
            'payment_status',
            'created_at',
        ]

    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Donation amount must be greater than zero."
            )

        return value

    def validate_donor_name(self, value):
        if not value.strip():
            raise serializers.ValidationError(
                "Donor name cannot be empty."
            )

        return value.strip()
