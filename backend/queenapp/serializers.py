
from rest_framework import serializers
from .models import (
    MembershipApplication,
    ContactMessage,
    VolunteerApplication,
    SupportRequest,
    Meeting,
    Event,
    Devotional,
    GalleryImage
)


class MembershipApplicationSerializer(serializers.ModelSerializer):

    class Meta:
        model = MembershipApplication
        fields = [
            'id',
            'full_name',
            'email',
            'phone',
            'location',
            'interest',
            'reason',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class ContactMessageSerializer(serializers.ModelSerializer):

    class Meta:
        model = ContactMessage
        fields = [
            'id',
            'name',
            'email',
            'phone',
            'subject',
            'message',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class VolunteerApplicationSerializer(serializers.ModelSerializer):

    class Meta:
        model = VolunteerApplication
        fields = [
            'id',
            'full_name',
            'email',
            'phone',
            'location',
            'area',
            'availability',
            'experience',
            'message',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class SupportRequestSerializer(serializers.ModelSerializer):

    class Meta:
        model = SupportRequest
        fields = [
            'id',
            'full_name',
            'email',
            'phone',
            'support_type',
            'preferred_contact',
            'message',
            'created_at',
        ]
        read_only_fields = ['id', 'created_at']


class MeetingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Meeting
        fields = [
            'id',
            'title',
            'meeting_date',
            'meeting_time',
            'venue',
            'attendance_information',
        ]


class EventSerializer(serializers.ModelSerializer):

    class Meta:
        model = Event
        fields = [
            'id',
            'title',
            'category',
            'description',
            'event_date',
            'event_time',
            'location',
        ]


class DevotionalSerializer(serializers.ModelSerializer):

    class Meta:
        model = Devotional
        fields = [
            'id',
            'title',
            'scripture',
            'message',
            'category',
        ]


class GalleryImageSerializer(serializers.ModelSerializer):

    image = serializers.ImageField(read_only=True)

    class Meta:
        model = GalleryImage
        fields = [
            'id',
            'title',
            'category',
            'image',
            'description',
        ]
