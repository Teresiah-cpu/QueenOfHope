
from django.conf import settings
from django.db import models


class MembershipApplication(models.Model):

    INTEREST_CHOICES = [
        ('Women Empowerment', 'Women Empowerment'),
        ('Mentorship', 'Mentorship'),
        ('Community Outreach', 'Community Outreach'),
        ('GBV Awareness and Prevention', 'GBV Awareness and Prevention'),
        ('Faith and Fellowship', 'Faith and Fellowship'),
        ('Volunteering', 'Volunteering'),
        ('Partnership', 'Partnership'),
        ('General Membership', 'General Membership'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='membership_applications'
    )

    full_name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    location = models.CharField(max_length=255)
    interest = models.CharField(
        max_length=100,
        choices=INTEREST_CHOICES,
        default='Women Empowerment'
    )
    reason = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name


class ContactMessage(models.Model):

    SUBJECT_CHOICES = [
        ('General Enquiry', 'General Enquiry'),
        ('Women Empowerment', 'Women Empowerment'),
        ('Programs and Activities', 'Programs and Activities'),
        ('Meetings and Events', 'Meetings and Events'),
        ('Partnership', 'Partnership'),
        ('Volunteering', 'Volunteering'),
        ('Support and Assistance', 'Support and Assistance'),
        ('Other', 'Other'),
    ]

    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    subject = models.CharField(
        max_length=100,
        choices=SUBJECT_CHOICES,
        default='General Enquiry'
    )
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.subject}"


class VolunteerApplication(models.Model):

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='volunteer_applications'
    )

    full_name = models.CharField(max_length=255)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    location = models.CharField(max_length=255, blank=True)

    area = models.CharField(max_length=100)
    availability = models.CharField(max_length=100)

    experience = models.TextField(blank=True)
    message = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name


class SupportRequest(models.Model):

    SUPPORT_CHOICES = [
        ('GBV and Abuse Support', 'GBV and Abuse Support'),
        ('Emotional Support', 'Emotional Support'),
        ('Mentorship', 'Mentorship and Guidance'),
        ('Skills Development', 'Skills and Empowerment'),
        ('Community Support', 'Community and Fellowship'),
        ('Faith-Based Support', 'Faith-Based Support'),
        ('Other', 'Other'),
    ]

    CONTACT_CHOICES = [
        ('Phone', 'Phone Call'),
        ('Email', 'Email'),
        ('WhatsApp', 'WhatsApp'),
    ]

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='support_requests'
    )

    full_name = models.CharField(max_length=255)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=20, blank=True)

    support_type = models.CharField(
        max_length=100,
        choices=SUPPORT_CHOICES
    )

    preferred_contact = models.CharField(
        max_length=20,
        choices=CONTACT_CHOICES,
        blank=True
    )

    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.full_name} - {self.support_type}"


class Meeting(models.Model):

    title = models.CharField(max_length=255)
    meeting_date = models.DateField()
    meeting_time = models.TimeField()
    venue = models.CharField(max_length=255)
    attendance_information = models.CharField(max_length=255)

    def __str__(self):
        return self.title


class Event(models.Model):

    title = models.CharField(max_length=255)
    category = models.CharField(max_length=100)
    description = models.TextField()

    event_date = models.DateField(
        blank=True,
        null=True
    )

    event_time = models.TimeField(
        blank=True,
        null=True
    )

    location = models.CharField(
        max_length=255,
        blank=True
    )

    def __str__(self):
        return self.title


class Devotional(models.Model):

    title = models.CharField(max_length=255)
    scripture = models.CharField(max_length=255)
    message = models.TextField()
    category = models.CharField(max_length=100)

    def __str__(self):
        return self.title


class GalleryImage(models.Model):

    CATEGORY_CHOICES = [
        ('Empowerment', 'Empowerment'),
        ('Meetings', 'Meetings'),
        ('Outreach', 'Outreach'),
        ('Fellowship', 'Fellowship'),
    ]

    title = models.CharField(max_length=255)

    category = models.CharField(
        max_length=100,
        choices=CATEGORY_CHOICES
    )

    image = models.ImageField(upload_to='gallery/')
    description = models.TextField()

    def __str__(self):
        return self.title
