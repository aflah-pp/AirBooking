import os
from celery import shared_task
from django.conf import settings
from email.mime.image import MIMEImage
from django.utils.html import strip_tags
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string


@shared_task
def send_reservation_email(
    user_email, username, room_name, hotel_name, start_date, end_date
):
    """
    Sends a reservation approval email with inline image.
    """
    subject = "🎉 Your room reservation is confirmed!"

    image_path = os.path.join(settings.BASE_DIR, "media/images/approved.jpg")

    html_content = render_to_string(
        "emails/reserve_approve.html",
        {
            "username": username,
            "room_name": room_name,
            "hotel_name": hotel_name,
            "start_date": start_date,
            "end_date": end_date,
            "image_cid": "approved_img",
        },
    )
    text_content = strip_tags(html_content)

    # Compose email
    email = EmailMultiAlternatives(
        subject,
        text_content,
        "no-reply@yourdomain.com",
        [user_email],
    )
    email.attach_alternative(html_content, "text/html")

    with open(image_path, "rb") as f:
        img = MIMEImage(f.read())
        img.add_header("Content-ID", "<approved_img>")
        img.add_header("Content-Disposition", "inline", filename="approved.jpg")
        email.attach(img)

    email.send()
