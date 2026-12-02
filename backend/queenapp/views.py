from django.shortcuts import render
from django.http import JsonResponse

# Create your views here.
def home(request):
    data = {
        "message": "Welcome to Queen of Hope Organization!",
        "organization": "Queen of Hope",
        "purpose": "Empowering women, restoring hope and transforming lives.",
        "status": "API is working successfully"
    }

    return JsonResponse(data)