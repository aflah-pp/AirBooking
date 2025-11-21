from rest_framework import serializers
from .models import Flight, FlightDetail


class FlightListSerializer(serializers.ModelSerializer):
    class Meta:
        model = Flight
        fields = "__all__"


class FlightDetailSerializer(serializers.ModelSerializer):
    flight = FlightListSerializer(read_only=True)
    flight_id = serializers.PrimaryKeyRelatedField(
        queryset=Flight.objects.all(), write_only=True
    )

    class Meta:
        model = FlightDetail
        fields = [
            "id",
            "flight",
            "flight_id",
            "description",
            "free_carry_on_bags",
            "meal",
            "boarding_pass",
            "on_time_ranking",
        ]

    def create(self, validated_data):
        flight = validated_data.pop("flight_id")
        return FlightDetail.objects.create(flight=flight, **validated_data)

    def update(self, instance, validated_data):
        if "flight_id" in validated_data:
            instance.flight = validated_data.pop("flight_id")
        return super().update(instance, validated_data)
