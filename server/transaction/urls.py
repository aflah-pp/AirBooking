from django.urls import path
from . import views

urlpatterns = [
    path("my-trips/", views.my_trips, name="user_trips"),
    path("payment-initiate/", views.initiate_payment, name="initiate_payment"),
    path("payment-status/", views.payment_status, name="payment_status"),
]
