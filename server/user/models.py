from django.db import models
from django.contrib.auth.models import AbstractUser

USER_ROLE_CHOICES = [
    ("USER", "User"),
    ("ADMIN", "Admin"),
]


class CustomUser(AbstractUser):
    email = models.EmailField(unique=True)
    phone_number = models.CharField(max_length=15, blank=True, null=True)
    role = models.CharField(max_length=10, choices=USER_ROLE_CHOICES, default="USER")
    is_approved = models.BooleanField(default=False)

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["username", "phone_number"]

    def __str__(self):
        return f"{self.email} ({self.role})"

    def save(self, *args, **kwargs):
        if self.is_superuser and self.role != "ADMIN":
            self.role = "ADMIN"
        super().save(*args, **kwargs)

    @property
    def is_admin(self):
        return self.is_staff or self.is_superuser or self.role == "ADMIN"
