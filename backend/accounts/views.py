
from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.middleware.csrf import CsrfViewMiddleware, get_token
from django.utils import timezone
from django.utils.text import slugify
from django.views.decorators.csrf import ensure_csrf_cookie

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from queenapp.models import (
    MembershipApplication,
    VolunteerApplication,
    SupportRequest,
    Meeting,
    Event,
)

from .models import MemberProfile


User = get_user_model()


def user_details(user):
    profile, _ = MemberProfile.objects.get_or_create(user=user)

    return {
        'id': user.id,
        'full_name': user.get_full_name(),
        'email': user.email,
        'phone': profile.phone,
        'location': profile.location,
    }


def check_csrf(request):
    django_request = request._request

    middleware = CsrfViewMiddleware(lambda req: None)

    csrf_response = middleware.process_view(
        django_request,
        lambda req: None,
        (),
        {}
    )

    if csrf_response is not None:
        return Response(
            {
                'error': 'Security verification failed. Please refresh the page and try again.'
            },
            status=status.HTTP_403_FORBIDDEN
        )

    return None


@ensure_csrf_cookie
@api_view(['GET'])
@permission_classes([AllowAny])
def csrf_token(request):
    return Response({
        'csrfToken': get_token(request)
    })


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    csrf_error = check_csrf(request)

    if csrf_error:
        return csrf_error

    full_name = request.data.get('full_name', '').strip()
    email = request.data.get('email', '').strip().lower()
    phone = request.data.get('phone', '').strip()
    location = request.data.get('location', '').strip()
    password = request.data.get('password', '')
    confirm_password = request.data.get('confirm_password', '')

    if not all([full_name, email, password, confirm_password]):
        return Response(
            {'error': 'Please complete all required fields.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if password != confirm_password:
        return Response(
            {'error': 'The passwords do not match.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(email__iexact=email).exists():
        return Response(
            {
                'error': 'An account with this email already exists. Please log in.'
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    try:
        validate_password(password)
    except ValidationError as error:
        return Response(
            {'error': list(error.messages)},
            status=status.HTTP_400_BAD_REQUEST
        )

    name_parts = full_name.split(maxsplit=1)
    first_name = name_parts[0]
    last_name = name_parts[1] if len(name_parts) > 1 else ''

    base_username = slugify(email.split('@')[0])[:130] or 'member'
    username = base_username
    counter = 1

    while User.objects.filter(username=username).exists():
        username = f'{base_username[:140]}{counter}'
        counter += 1

    try:
        with transaction.atomic():
            user = User.objects.create_user(
                username=username,
                email=email,
                password=password,
                first_name=first_name,
                last_name=last_name,
                is_staff=False,
                is_superuser=False,
            )

            MemberProfile.objects.create(
                user=user,
                phone=phone,
                location=location,
            )

        login(request, user)

        return Response(
            {
                'message': 'Your account has been created successfully.',
                'user': user_details(user),
                'csrfToken': get_token(request),
            },
            status=status.HTTP_201_CREATED
        )

    except IntegrityError:
        return Response(
            {
                'error': 'We could not create your account. Please try again.'
            },
            status=status.HTTP_400_BAD_REQUEST
        )


@api_view(['POST'])
@permission_classes([AllowAny])
def member_login(request):
    csrf_error = check_csrf(request)

    if csrf_error:
        return csrf_error

    email = request.data.get('email', '').strip().lower()
    password = request.data.get('password', '')

    if not email or not password:
        return Response(
            {'error': 'Please enter your email and password.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    user_record = User.objects.filter(email__iexact=email).first()

    if not user_record:
        return Response(
            {'error': 'Invalid email or password.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    user = authenticate(
        request,
        username=user_record.username,
        password=password
    )

    if user is None:
        return Response(
            {'error': 'Invalid email or password.'},
            status=status.HTTP_400_BAD_REQUEST
        )

    login(request, user)

    return Response({
        'message': 'Login successful.',
        'user': user_details(user),
        'csrfToken': get_token(request),
    })


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def member_logout(request):
    logout(request)

    return Response({
        'message': 'You have been logged out.'
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_member(request):
    return Response({
        'user': user_details(request.user)
    })


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def member_dashboard(request):
    user = request.user
    today = timezone.localdate()

    memberships = MembershipApplication.objects.filter(
        user=user
    ).order_by('-created_at')

    volunteer_applications = VolunteerApplication.objects.filter(
        user=user
    ).order_by('-created_at')

    support_requests = SupportRequest.objects.filter(
        user=user
    ).order_by('-created_at')

    upcoming_events = Event.objects.filter(
        event_date__gte=today
    ).order_by('event_date', 'event_time')

    upcoming_meetings = Meeting.objects.filter(
        meeting_date__gte=today
    ).order_by('meeting_date', 'meeting_time')

    return Response({
        'user': user_details(user),

        'membership_applications': [
            {
                'id': item.id,
                'interest': item.interest,
                'created_at': item.created_at,
            }
            for item in memberships
        ],

        'volunteer_applications': [
            {
                'id': item.id,
                'area': item.area,
                'availability': item.availability,
                'created_at': item.created_at,
            }
            for item in volunteer_applications
        ],

        'support_requests': [
            {
                'id': item.id,
                'support_type': item.support_type,
                'message': item.message,
                'created_at': item.created_at,
            }
            for item in support_requests
        ],

        'upcoming_events': [
            {
                'id': item.id,
                'title': item.title,
                'category': item.category,
                'description': item.description,
                'date': item.event_date,
                'time': item.event_time,
                'location': item.location,
            }
            for item in upcoming_events
        ],

        'upcoming_meetings': [
            {
                'id': item.id,
                'title': item.title,
                'date': item.meeting_date,
                'time': item.meeting_time,
                'venue': item.venue,
                'attendance_information': item.attendance_information,
            }
            for item in upcoming_meetings
        ],
    })
