from django.urls import path
from . import views

urlpatterns = [
    path("login/", views.login_user, name="login_user"),
    path("register/", views.register_user, name="register_user"),
    path("users/all/", views.all_users, name="all_users"),
    path("users/pending/", views.user_application, name="all_users_applications"),
    path("users/approve/<int:pk>/", views.approve_user, name="approve_user"),
    path("users/reject/<int:pk>/", views.reject_user, name="reject_user"),
]
