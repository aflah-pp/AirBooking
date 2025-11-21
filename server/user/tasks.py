import os
from celery import shared_task
from django.conf import settings
from email.mime.image import MIMEImage
from django.utils.html import strip_tags
from django.core.mail import EmailMultiAlternatives
from django.template.loader import render_to_string


REJECTION_IMAGE_URL = "http://127.0.0.1:8000/media/images/rejected.jpg"


@shared_task
def send_approval_email(user_email, username):
    subject = "🎉 Your account has been approved!"

    image_path = os.path.join(settings.BASE_DIR, "media/images/approved.jpg")

    html_content = render_to_string(
        "/approval_email.html",
        {
            "username": username,
            "image_cid": "approved_img",
        },
    )
    text_content = strip_tags(html_content)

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


@shared_task
def send_rejection_email(user_email, username):
    subject = "❌ Your account request was rejected"
    image_path = os.path.join(settings.BASE_DIR, "media/images/rejected.jpg")

    html_content = render_to_string(
        "/rejection_email.html",
        {
            "username": username,
            "image_cid": "rejected_img",
        },
    )
    text_content = strip_tags(html_content)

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
