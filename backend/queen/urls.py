
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),

    # Main organization API
    path('api/', include('queenapp.urls')),

    # Donations API
    path('api/donations/', include('donations.urls')),
]
