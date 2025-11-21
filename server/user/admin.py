from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser


# -----------------------------
# CustomUser Admin
# -----------------------------
@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):
    model = CustomUser
    list_display = ("email", "username", "role", "is_staff", "is_approved")
    list_filter = ("role", "is_staff", "is_approved")
    search_fields = ("email", "username")

    ordering = ("email",)
    fieldsets = (
        (None, {"fields": ("email", "username")}),
        (
            "Permissions",
            {"fields": ("role", "is_approved")},
        ),
        ("Important dates", {"fields": ("last_login", "date_joined")}),
    )
    add_fieldsets = (
        (
            None,
            {
                "classes": ("wide",),
                "fields": (
                    "email",
                    "username",
                    "password1",
                    "password2",
                    "role",
                    "is_staff",
                    "is_approved",
                ),
            },
        ),
    )
