
from django.urls import path

from . import views


urlpatterns = [
    path('csrf/', views.csrf_token, name='member_csrf'),
    path('register/', views.register, name='member_register'),
    path('login/', views.member_login, name='member_login'),
    path('logout/', views.member_logout, name='member_logout'),
    path('me/', views.current_member, name='current_member'),
    path('dashboard/', views.member_dashboard, name='member_dashboard'),
]
