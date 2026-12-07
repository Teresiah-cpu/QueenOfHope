
from django.urls import path
from . import views
from .chatbot import chatbot_response

urlpatterns = [
    path('', views.home, name='home'),

    path(
        'membership/',
        views.submit_membership,
        name='submit_membership'
    ),

    path(
        'contact/',
        views.submit_contact_message,
        name='submit_contact_message'
    ),

    path(
        'volunteer/',
        views.submit_volunteer_application,
        name='submit_volunteer_application'
    ),

    path(
        'support-request/',
        views.submit_support_request,
        name='submit_support_request'
    ),

    path(
        'meetings/',
        views.get_meetings,
        name='get_meetings'
    ),

    path(
        'events/',
        views.get_events,
        name='get_events'
    ),

    path(
        'devotionals/',
        views.get_devotionals,
        name='get_devotionals'
    ),

    path(
        'gallery/',
        views.get_gallery_images,
        name='get_gallery_images'
    ),

    path(
        'chatbot/',
        chatbot_response,
        name='chatbot_response'
    ),
]
