from django.urls import path
from . import views

urlpatterns = [
    path("all/", views.hotel_list, name="hotel-list"),
    path("rooms/<int:hotelId>/", views.room_list, name="room-list-by-hotel"),
    path("rooms/all/", views.room_list_all, name="room-list-by-hotel"),
    path("rooms/<int:pk>/details/", views.room_detail, name="room-detail"),
    path("reserve/", views.create_reservation, name="create-reservation"),
    path("my-reserve/", views.reserve_list, name="view-all-reservation"),
    path(
        "rooms/<int:room_id>/booked-dates/",
        views.room_booked_dates,
        name="room-booked-dates",
    ),
]
