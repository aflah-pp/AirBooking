from rest_framework import serializers
from .models import UserBooks, Transaction
from flight.serializers import FlightListSerializer
from user.serializer import UserSerializer


class TransactionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Transaction
        fields = ["id", "ref", "amount", "status", "created_at"]


class MyTripSerializer(serializers.ModelSerializer):
    flight = FlightListSerializer()
    transaction = TransactionSerializer()
    user = UserSerializer()

    class Meta:
        model = UserBooks
        fields = ["id", "flight", "transaction", "user"]
