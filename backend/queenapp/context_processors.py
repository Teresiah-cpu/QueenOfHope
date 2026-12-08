
from datetime import date, datetime, time, timedelta

from django.db.models import Count, Sum, Min
from django.db.models.functions import TruncMonth, TruncDate
from django.utils import timezone

from .models import (
    MembershipApplication,
    VolunteerApplication,
    ContactMessage,
    SupportRequest,
)

from donations.models import Donation


def dashboard_charts(request):

    if not request.path_info.rstrip("/").endswith("admin"):
        return {}

    if not request.user.is_authenticated or not request.user.is_staff:
        return {}

    today = timezone.localdate()
    current_month = date(today.year, today.month, 1)

    selected_range = request.GET.get("range", "6m")

    if selected_range not in ("30d", "6m", "12m", "all"):
        selected_range = "6m"

    models = [
        MembershipApplication,
        VolunteerApplication,
        ContactMessage,
        SupportRequest,
        Donation,
    ]

    if selected_range == "30d":
        start_date = today - timedelta(days=29)
        group_by_day = True

    elif selected_range == "6m":
        month_index = current_month.year * 12 + current_month.month - 1 - 5
        year, month = divmod(month_index, 12)
        start_date = date(year, month + 1, 1)
        group_by_day = False

    elif selected_range == "12m":
        month_index = current_month.year * 12 + current_month.month - 1 - 11
        year, month = divmod(month_index, 12)
        start_date = date(year, month + 1, 1)
        group_by_day = False

    else:
        earliest_dates = [
            model.objects.aggregate(first=Min("created_at"))["first"]
            for model in models
        ]

        earliest_dates = [item for item in earliest_dates if item]

        if earliest_dates:
            earliest_date = min(earliest_dates)
            earliest_date = timezone.localtime(earliest_date).date()
            start_date = date(earliest_date.year, earliest_date.month, 1)
        else:
            start_date = current_month

        group_by_day = False

    start_datetime = timezone.make_aware(
        datetime.combine(start_date, time.min),
        timezone.get_current_timezone()
    )

    if group_by_day:
        number_of_days = (today - start_date).days + 1

        periods = [
            start_date + timedelta(days=offset)
            for offset in range(number_of_days)
        ]

        labels = [period.strftime("%d %b") for period in periods]
        period_keys = [period.strftime("%Y-%m-%d") for period in periods]

    else:
        periods = []
        current = start_date

        while current <= current_month:
            periods.append(current)

            month_index = current.year * 12 + current.month
            year, month = divmod(month_index, 12)
            current = date(year, month + 1, 1)

        labels = [period.strftime("%b %Y") for period in periods]
        period_keys = [period.strftime("%Y-%m") for period in periods]

    def get_period_key(value):
        if group_by_day:
            return value.strftime("%Y-%m-%d")

        return value.strftime("%Y-%m")

    def monthly_counts(model):
        if group_by_day:
            records = (
                model.objects
                .filter(created_at__gte=start_datetime)
                .annotate(period=TruncDate("created_at"))
                .values("period")
                .annotate(total=Count("id"))
                .order_by("period")
            )
        else:
            records = (
                model.objects
                .filter(created_at__gte=start_datetime)
                .annotate(period=TruncMonth("created_at"))
                .values("period")
                .annotate(total=Count("id"))
                .order_by("period")
            )

        totals = {
            get_period_key(record["period"]): record["total"]
            for record in records
        }

        return [totals.get(key, 0) for key in period_keys]

    def donation_income():
        donations = Donation.objects.filter(
            created_at__gte=start_datetime,
            payment_status="successful"
        )

        if group_by_day:
            records = (
                donations
                .annotate(period=TruncDate("created_at"))
                .values("period")
                .annotate(total=Sum("amount"))
                .order_by("period")
            )
        else:
            records = (
                donations
                .annotate(period=TruncMonth("created_at"))
                .values("period")
                .annotate(total=Sum("amount"))
                .order_by("period")
            )

        totals = {
            get_period_key(record["period"]): int(record["total"] or 0)
            for record in records
        }

        return [totals.get(key, 0) for key in period_keys]

    membership_interests = (
        MembershipApplication.objects
        .filter(created_at__gte=start_datetime)
        .values("interest")
        .annotate(total=Count("id"))
        .order_by("-total")
    )

    donation_statuses = (
        Donation.objects
        .filter(created_at__gte=start_datetime)
        .values("payment_status")
        .annotate(total=Count("id"))
    )

    status_totals = {
        item["payment_status"]: item["total"]
        for item in donation_statuses
    }

    return {
        "dashboard_chart_data": {
            "labels": labels,

            "membership": monthly_counts(MembershipApplication),
            "volunteers": monthly_counts(VolunteerApplication),

            "contact_messages": monthly_counts(ContactMessage),
            "support_requests": monthly_counts(SupportRequest),

            "donation_income": donation_income(),

            "donation_status_labels": [
                "Successful",
                "Pending",
                "Failed",
                "Cancelled",
            ],

            "donation_status_values": [
                status_totals.get("successful", 0),
                status_totals.get("pending", 0),
                status_totals.get("failed", 0),
                status_totals.get("cancelled", 0),
            ],

            "interest_labels": [
                item["interest"] for item in membership_interests
            ],

            "interest_values": [
                item["total"] for item in membership_interests
            ],

            "selected_range": selected_range,
        }
    }
