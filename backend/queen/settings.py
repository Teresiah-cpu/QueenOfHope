
"""
Django settings for queen project.
"""

from pathlib import Path
import os

from dotenv import load_dotenv

from jazzmin.menu import Group, Model


# Project base directory and environment variables.
BASE_DIR = Path(__file__).resolve().parent.parent
load_dotenv(BASE_DIR / ".env")


# Django security settings.
SECRET_KEY = 'HIDDEN'

DEBUG = True

ALLOWED_HOSTS = [
    "127.0.0.1",
    "localhost",
    "subdued-rocking-occupancy.ngrok-free.dev",
]


# Installed Django and third-party applications.
INSTALLED_APPS = [
    "jazzmin",
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",
    "queenapp",
    "donations",
    "rest_framework",
    "corsheaders",
]


# Request and response middleware.
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]


# Main project URL configuration.
ROOT_URLCONF = "queen.urls"


# Django template configuration.
TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        
        "DIRS": [BASE_DIR / "templates"],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [

                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
                "queenapp.context_processors.dashboard_charts",
            ],
        },
    },
]


WSGI_APPLICATION = "queen.wsgi.application"


# SQLite database configuration.
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.sqlite3",
    }
}


# Password validation rules.
AUTH_PASSWORD_VALIDATORS = [
    {
        "NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.MinimumLengthValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.CommonPasswordValidator",
    },
    {
        "NAME": "django.contrib.auth.password_validation.NumericPasswordValidator",
    },
]


# Language and timezone configuration.
LANGUAGE_CODE = "en-us"
TIME_ZONE = "UTC"
USE_I18N = True
USE_TZ = True


# Static files configuration.
STATIC_URL = "static/"

STATICFILES_DIRS = [
    BASE_DIR / "static",
    ("queen_gallery", BASE_DIR / "media" / "gallery"),
]


# Console email configuration.
MAILERS = {
    "default": {
        "BACKEND": "django.core.mail.backends.console.EmailBackend",
    },
}


# Uploaded media files.
MEDIA_URL = "/media/"
MEDIA_ROOT = BASE_DIR / "media"


# React frontend connection.
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]


# Queen of Hope administration dashboard.
JAZZMIN_SETTINGS = {
    "site_title": "Queen of Hope Admin",
    "site_header": "Queen of Hope Admin",
    "site_brand": "",

    # Queen of Hope branding images.
    "site_logo": "queen_gallery/logo.png",
    "login_logo": "queen_gallery/logo.png",
    "site_logo_classes": "img-fluid",

    "welcome_sign": (
        "Welcome to the Queen of Hope Management Portal"
    ),
    "copyright": "Queen of Hope Organization",

    # Dashboard navigation layout.
    "show_sidebar": True,
    "navigation_expanded": True,

    # Database record counts.
    "dashboard_counts": [
        "queenapp.membershipapplication",
        "queenapp.volunteerapplication",
        "queenapp.supportrequest",
        "queenapp.contactmessage",
        "queenapp.meeting",
        "queenapp.event",
        "queenapp.devotional",
        "queenapp.galleryimage",
        "donations.donation",
    ],

    # Dashboard and sidebar model groups.
    "side_menu": [
        Group(
            "Community",
            [
                Model("queenapp.membershipapplication"),
                Model("queenapp.volunteerapplication"),
                Model("queenapp.supportrequest"),
            ],
            icon="fas fa-hand-holding-heart",
        ),
        Group(
            "Communications",
            [
                Model("queenapp.contactmessage"),
            ],
            icon="fas fa-envelope",
        ),
        Group(
            "Programs and Content",
            [
                Model("queenapp.meeting"),
                Model("queenapp.event"),
                Model("queenapp.devotional"),
                Model("queenapp.galleryimage"),
            ],
            icon="fas fa-calendar-alt",
        ),
        Group(
            "Finance",
            [
                Model("donations.donation"),
            ],
            icon="fas fa-donate",
        ),
        Group(
            "Administration",
            [
                Model("auth.user"),
                Model("auth.group"),
            ],
            icon="fas fa-user-shield",
        ),
    ],

    # Model navigation icons.
    "icons": {
        "queenapp.membershipapplication": "fas fa-users",
        "queenapp.contactmessage": "fas fa-envelope",
        "queenapp.volunteerapplication": "fas fa-hands-helping",
        "queenapp.supportrequest": "fas fa-life-ring",
        "queenapp.meeting": "fas fa-calendar-alt",
        "queenapp.event": "fas fa-calendar",
        "queenapp.devotional": "fas fa-book-open",
        "queenapp.galleryimage": "fas fa-images",
        "donations.donation": "fas fa-donate",
        "auth.user": "fas fa-user",
        "auth.group": "fas fa-users-cog",
    },

    # Dashboard appearance controls.
    "show_ui_builder": True,
    "show_theme_chooser": True,
    "use_google_fonts_cdn": False,

    # Main website navigation link.
    "topmenu_links": [
        {
            "name": "View Main Website",
            "url": "http://localhost:5173",
            "new_window": True,
        },
    ],

    # Admin form layout.
    "changeform_format": "horizontal_tabs",
}


# Queen of Hope dashboard colours and layout.
JAZZMIN_UI_TWEAKS = {
    "theme": "pulse",
    "default_theme_mode": "light",
    "navbar": "navbar-dark navbar-purple",
    "sidebar": "sidebar-dark-purple",
    "brand_colour": "navbar-purple",
    "accent": "accent-warning",
    "navbar_fixed": True,
    "sidebar_nav_child_indent": True,
    "sidebar_nav_compact_style": True,
    "compact_mode": True,
    "no_navbar_border": True,
    "actions_sticky_top": True,
}


# Safaricom Daraja environment and credentials.
MPESA_ENVIRONMENT = os.getenv("MPESA_ENVIRONMENT", "sandbox")
MPESA_CONSUMER_KEY = os.getenv("MPESA_CONSUMER_KEY")
MPESA_CONSUMER_SECRET = os.getenv("MPESA_CONSUMER_SECRET")
MPESA_SHORTCODE = os.getenv("MPESA_SHORTCODE")
MPESA_PASSKEY = os.getenv("MPESA_PASSKEY")
MPESA_CALLBACK_URL = os.getenv("MPESA_CALLBACK_URL")



# Gmail configuration for password-reset emails.
MAILERS = {
    "default": {
        "BACKEND": "django.core.mail.backends.smtp.EmailBackend",
        "OPTIONS": {
            "host": "smtp.gmail.com",
            "port": 465,
            "username": os.getenv("EMAIL_HOST_USER"),
            "password": os.getenv("EMAIL_HOST_PASSWORD"),
            "use_ssl": True,
            "use_tls": False,
            "timeout": 30,
        },
    },
}

DEFAULT_FROM_EMAIL = os.getenv(
    "DEFAULT_FROM_EMAIL",
    os.getenv("EMAIL_HOST_USER", "")
)


# Admin session security
SESSION_EXPIRE_AT_BROWSER_CLOSE = True
SESSION_COOKIE_AGE = 1800
SESSION_SAVE_EVERY_REQUEST = True


