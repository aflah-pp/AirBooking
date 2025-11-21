from rest_framework import serializers
from .models import Hotel, Room, Reservation


class HotelListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hotel
        fields = [
            "id",
            "name",
            "location",
            "contact",
            "hotel_no",
            "image",
            "description",
        ]


class HotelDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = Hotel
        fields = "__all__"


class RoomListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Room
        fields = ["id", "name", "size", "price", "reserved", "max_person", "img"]


class RoomDetailSerializer(serializers.ModelSerializer):
    hotel = HotelDetailSerializer()

    class Meta:
        model = Room
        fields = [
            "id",
            "name",
            "description",
            "wifi",
            "coffee",
            "parking_space",
            "food",
            "gym",
            "drinks",
            "size",
            "price",
            "reserved",
            "max_person",
            "img",
            "imgLg",
            "hotel",
        ]


from datetime import date


class ReservationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reservation
        fields = "__all__"

    def validate(self, data):
        room = data["room"]
        start = data["start_date"]
        end = data["end_date"]

        # Prevent past dates
        if start < date.today():
            raise serializers.ValidationError("Start date cannot be in the past.")

        if start >= end:
            raise serializers.ValidationError("End date must be after start date.")

        # Check for overlaps
        overlaps = Reservation.objects.filter(
            room=room,
            start_date__lt=end,
            end_date__gt=start,
        ).exists()

        if overlaps:
            raise serializers.ValidationError(
                "This room is already reserved for the selected dates."
            )

        return data


class ReservationDetailSerializer(serializers.ModelSerializer):
    hotel = HotelListSerializer()
    room = RoomListSerializer()

    class Meta:
        model = Reservation
        fields = "__all__"
