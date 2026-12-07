
from django.contrib import admin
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


@admin.register(MembershipApplication)
class MembershipApplicationAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'phone', 'interest', 'created_at')
    search_fields = ('full_name', 'email', 'phone', 'location')
    list_filter = ('interest', 'created_at')
    ordering = ('-created_at',)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'phone', 'subject', 'created_at')
    search_fields = ('name', 'email', 'phone', 'message')
    list_filter = ('subject', 'created_at')
    ordering = ('-created_at',)


@admin.register(VolunteerApplication)
class VolunteerApplicationAdmin(admin.ModelAdmin):
    list_display = (
        'full_name',
        'email',
        'phone',
        'area',
        'availability',
        'created_at'
    )
    search_fields = (
        'full_name',
        'email',
        'phone',
        'location',
        'area',
        'experience'
    )
    list_filter = ('area', 'availability', 'created_at')
    ordering = ('-created_at',)


@admin.register(SupportRequest)
class SupportRequestAdmin(admin.ModelAdmin):
    list_display = (
        'full_name',
        'support_type',
        'preferred_contact',
        'created_at'
    )
    search_fields = (
        'full_name',
        'email',
        'phone',
        'message'
    )
    list_filter = ('support_type', 'preferred_contact', 'created_at')
    ordering = ('-created_at',)


@admin.register(Meeting)
class MeetingAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'meeting_date',
        'meeting_time',
        'venue'
    )
    search_fields = ('title', 'venue', 'attendance_information')
    list_filter = ('meeting_date',)
    ordering = ('meeting_date', 'meeting_time')


@admin.register(Event)
class EventAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'category',
        'event_date',
        'event_time',
        'location'
    )
    search_fields = ('title', 'category', 'description', 'location')
    list_filter = ('category', 'event_date')
    ordering = ('event_date', 'event_time')


@admin.register(Devotional)
class DevotionalAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'scripture',
        'category'
    )
    search_fields = (
        'title',
        'scripture',
        'message',
        'category'
    )
    list_filter = ('category',)
    ordering = ('title',)


@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = (
        'title',
        'category'
    )
    search_fields = (
        'title',
        'description'
    )
    list_filter = ('category',)
    ordering = ('title',)
