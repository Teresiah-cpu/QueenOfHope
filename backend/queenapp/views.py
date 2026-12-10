
from django.http import JsonResponse
from django.db.models import Q
from django.utils import timezone

from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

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

from .serializers import (
    MembershipApplicationSerializer,
    ContactMessageSerializer,
    VolunteerApplicationSerializer,
    SupportRequestSerializer,
    MeetingSerializer,
    EventSerializer,
    DevotionalSerializer,
    GalleryImageSerializer
)


def home(request):
    data = {
        "message": "Welcome to Queen of Hope Organization!",
        "organization": "Queen of Hope",
        "purpose": "Empowering women, restoring hope and transforming lives.",
        "status": "API is working successfully"
    }

    return JsonResponse(data)


@api_view(['POST'])
def submit_membership(request):
    serializer = MembershipApplicationSerializer(data=request.data)

    if serializer.is_valid():
        user = request.user if request.user.is_authenticated else None
        serializer.save(user=user)

        return Response(
            {
                "message": "Your membership application has been submitted successfully.",
                "application": serializer.data
            },
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['POST'])
def submit_contact_message(request):
    serializer = ContactMessageSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {
                "message": "Your message has been submitted successfully.",
                "contact_message": serializer.data
            },
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['POST'])
def submit_volunteer_application(request):
    serializer = VolunteerApplicationSerializer(data=request.data)

    if serializer.is_valid():
        user = request.user if request.user.is_authenticated else None
        serializer.save(user=user)

        return Response(
            {
                "message": "Your volunteer application has been submitted successfully.",
                "application": serializer.data
            },
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['POST'])
def submit_support_request(request):
    serializer = SupportRequestSerializer(data=request.data)

    if serializer.is_valid():
        user = request.user if request.user.is_authenticated else None
        serializer.save(user=user)

        return Response(
            {
                "message": "Your support request has been submitted successfully.",
                "support_request": serializer.data
            },
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
def get_meetings(request):
    meetings = Meeting.objects.all().order_by(
        'meeting_date',
        'meeting_time'
    )

    serializer = MeetingSerializer(meetings, many=True)

    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
def get_events(request):
    today = timezone.localdate()

    events = Event.objects.filter(
        Q(event_date__gte=today) |
        Q(event_date__isnull=True)
    ).order_by(
        'event_date',
        'event_time'
    )

    serializer = EventSerializer(events, many=True)

    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
def get_devotionals(request):
    devotionals = Devotional.objects.all().order_by('id')

    serializer = DevotionalSerializer(devotionals, many=True)

    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(['GET'])
def get_gallery_images(request):
    gallery_images = GalleryImage.objects.all().order_by('id')

    serializer = GalleryImageSerializer(
        gallery_images,
        many=True,
        context={'request': request}
    )

    return Response(serializer.data, status=status.HTTP_200_OK)
