from django.db import models
from django.conf import settings


class Hotel(models.Model):
    name = models.CharField(max_length=35)
    location = models.CharField(max_length=50)
    description = models.CharField(max_length=150)
    contact = models.CharField(max_length=20)
    hotel_no = models.IntegerField()
    image = models.ImageField(upload_to="hotel_images/")

    def __str__(self):
        return f"{self.name} at {self.location}"


class Room(models.Model):
    name = models.CharField(max_length=15)
    description = models.CharField(max_length=100)
    wifi = models.BooleanField(default=False)
    coffee = models.BooleanField(default=False)
    parking_space = models.BooleanField(default=False)
    food = models.BooleanField(default=False)
    gym = models.BooleanField(default=False)
    drinks = models.BooleanField(default=False)
    size = models.IntegerField()
    max_person = models.IntegerField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    reserved = models.BooleanField(default=False)
    img = models.ImageField(upload_to="room_images/")
    imgLg = models.ImageField(upload_to="room_images/")

    hotel = models.ForeignKey(Hotel, on_delete=models.CASCADE, related_name="rooms")

    def __str__(self):
        return f"Room {self.name} of {self.hotel.name}"


class Reservation(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="reservations",
    )
    room = models.ForeignKey(
        Room, on_delete=models.CASCADE, related_name="reservations"
    )
    hotel = models.ForeignKey(
        Hotel,
        on_delete=models.CASCADE,
        related_name="reservation_hotel",
    )

    start_date = models.DateField()
    end_date = models.DateField()

    def __str__(self):
        return f"{self.hotel.name} reserved by {self.user.username}"
