
from django.contrib import admin

# Import all the existing models that will be managed through Django Admin.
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


# Register the MembershipApplication model in Django Admin.
# This allows administrators to view and manage membership applications.
@admin.register(MembershipApplication)
class MembershipApplicationAdmin(admin.ModelAdmin):

    # Choose the information displayed in the membership applications table.
    list_display = (
        'full_name',
        'email',
        'phone',
        'interest',
        'created_at'
    )

    # Allow administrators to search applications using the applicant's details.
    search_fields = (
        'full_name',
        'email',
        'phone',
        'location'
    )

    # Add filters to help administrators find applications by interest or submission date.
    list_filter = (
        'interest',
        'created_at'
    )

    # Display the most recently submitted membership applications first.
    ordering = ('-created_at',)


# Register the ContactMessage model in Django Admin.
# This allows administrators to read and manage messages submitted through the website.
@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):

    # Choose the information displayed in the contact messages table.
    list_display = (
        'name',
        'email',
        'phone',
        'subject',
        'created_at'
    )

    # Allow administrators to search messages using contact details or message content.
    search_fields = (
        'name',
        'email',
        'phone',
        'message'
    )

    # Allow administrators to filter messages by subject and submission date.
    list_filter = (
        'subject',
        'created_at'
    )

    # Display the newest contact messages first.
    ordering = ('-created_at',)


# Register the VolunteerApplication model in Django Admin.
# This allows administrators to review and manage volunteer applications.
@admin.register(VolunteerApplication)
class VolunteerApplicationAdmin(admin.ModelAdmin):

    # Display important volunteer information in the applications table.
    list_display = (
        'full_name',
        'email',
        'phone',
        'area',
        'availability',
        'created_at'
    )

    # Allow administrators to search for volunteers using their personal details,
    # location, area of interest and previous experience.
    search_fields = (
        'full_name',
        'email',
        'phone',
        'location',
        'area',
        'experience'
    )

    # Add filters for volunteer interests, availability and application date.
    list_filter = (
        'area',
        'availability',
        'created_at'
    )

    # Show the newest volunteer applications first.
    ordering = ('-created_at',)


# Register the SupportRequest model in Django Admin.
# This allows authorized administrators to review support requests submitted through the website.
@admin.register(SupportRequest)
class SupportRequestAdmin(admin.ModelAdmin):

    # Display the main information administrators need when reviewing support requests.
    list_display = (
        'full_name',
        'support_type',
        'preferred_contact',
        'created_at'
    )

    # Allow administrators to search support requests by name, contact details or message.
    search_fields = (
        'full_name',
        'email',
        'phone',
        'message'
    )

    # Allow administrators to filter requests by support category,
    # preferred contact method and submission date.
    list_filter = (
        'support_type',
        'preferred_contact',
        'created_at'
    )

    # Display the most recently submitted support requests first.
    ordering = ('-created_at',)


# Register the Meeting model in Django Admin.
# This allows administrators to create, update and remove organization meetings.
@admin.register(Meeting)
class MeetingAdmin(admin.ModelAdmin):

    # Display meeting details in the meetings management table.
    list_display = (
        'title',
        'meeting_date',
        'meeting_time',
        'venue'
    )

    # Allow administrators to search meetings by title, venue or attendance information.
    search_fields = (
        'title',
        'venue',
        'attendance_information'
    )

    # Allow administrators to filter meetings by their scheduled date.
    list_filter = ('meeting_date',)

    # Arrange meetings by date and then by time.
    ordering = (
        'meeting_date',
        'meeting_time'
    )


# Register the Event model in Django Admin.
# This allows administrators to manage events displayed on the website.
@admin.register(Event)
class EventAdmin(admin.ModelAdmin):

    # Display the important event details in the events management table.
    list_display = (
        'title',
        'category',
        'event_date',
        'event_time',
        'location'
    )

    # Allow administrators to search events by title, category,
    # description or location.
    search_fields = (
        'title',
        'category',
        'description',
        'location'
    )

    # Add filters for event category and scheduled date.
    list_filter = (
        'category',
        'event_date'
    )

    # Arrange events by date and then by time.
    ordering = (
        'event_date',
        'event_time'
    )


# Register the Devotional model in Django Admin.
# This allows administrators to publish and manage devotionals on the website.
@admin.register(Devotional)
class DevotionalAdmin(admin.ModelAdmin):

    # Display the devotional title, scripture reference and category.
    list_display = (
        'title',
        'scripture',
        'category'
    )

    # Allow administrators to search devotionals by title,
    # scripture reference, message content or category.
    search_fields = (
        'title',
        'scripture',
        'message',
        'category'
    )

    # Allow administrators to filter devotionals by category.
    list_filter = ('category',)

    # Arrange devotional records alphabetically by title.
    ordering = ('title',)


# Register the GalleryImage model in Django Admin.
# This allows administrators to upload and manage photographs displayed in the website gallery.
@admin.register(GalleryImage)
class GalleryImageAdmin(admin.ModelAdmin):

    # Display the gallery image title and category in the management table.
    list_display = (
        'title',
        'category'
    )

    # Allow administrators to search gallery images by title or description.
    search_fields = (
        'title',
        'description'
    )

    # Allow administrators to filter gallery images by category.
    list_filter = ('category',)

    # Arrange gallery images alphabetically by title.
    ordering = ('title',)

admin.site.index_template = "admin/custom_index.html"