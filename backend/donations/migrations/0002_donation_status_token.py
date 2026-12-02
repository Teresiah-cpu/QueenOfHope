
import uuid

from django.db import migrations, models


def generate_tokens_for_existing_donations(apps, schema_editor):
    Donation = apps.get_model('donations', 'Donation')

    for donation in Donation.objects.all().iterator():
        donation.status_token = uuid.uuid4()
        donation.save(update_fields=['status_token'])


class Migration(migrations.Migration):

    dependencies = [
        ('donations', '0001_initial'),
    ]

    operations = [
        migrations.AddField(
            model_name='donation',
            name='status_token',
            field=models.UUIDField(
                null=True,
                editable=False,
            ),
        ),

        migrations.RunPython(
            generate_tokens_for_existing_donations,
            migrations.RunPython.noop,
        ),

        migrations.AlterField(
            model_name='donation',
            name='status_token',
            field=models.UUIDField(
                default=uuid.uuid4,
                unique=True,
                editable=False,
            ),
        ),
    ]
