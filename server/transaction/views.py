import uuid
import math
from decimal import Decimal
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from flight.models import Flight
from .models import Transaction, UserBooks
from .serializers import MyTripSerializer


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def initiate_payment(request):
    flight_id = request.data.get("flight_id")
    amount = request.data.get("amount")

    if not flight_id or not amount:
        return Response({"error": "Missing flight_id or amount"}, status=400)

    try:
        flight = Flight.objects.get(id=flight_id)
    except Flight.DoesNotExist:
        return Response({"error": "Invalid flight ID"}, status=404)

    tx_ref = str(uuid.uuid4())
    order_id = f"order_{tx_ref[:8]}"

    Transaction.objects.create(
        ref=tx_ref,
        user=request.user,
        flight=flight,
        amount=amount,
        status="pending",
    )

    payment_link = f"http://localhost:5173/payment?order_id={order_id}&amount={amount}"

    return Response(
        {
            "payment_link": payment_link,
            "order_id": order_id,
            "amount": amount,
            "flight": str(flight),
        }
    )


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def payment_status(request):
    order_id = request.data.get("order_id")
    payment_status = request.data.get("status")

    if not order_id or not payment_status:
        return Response({"error": "Missing order_id or status"}, status=400)

    tx_ref = order_id.replace("order_", "")

    try:
        transaction = Transaction.objects.get(ref__startswith=tx_ref)
    except Transaction.DoesNotExist:
        return Response({"error": "Transaction not found"}, status=404)

    flight = transaction.flight
    user = request.user

    if payment_status == "success":
        transaction.status = "completed"
        transaction.save()

        UserBooks.objects.create(
            user=user, flight=flight, transaction=transaction  # FIXED
        )

        redirect_url = (
            f"http://localhost:5173/payment/status?order_id={order_id}&status=success"
        )

    else:
        transaction.status = "failed"
        transaction.save()

        redirect_url = (
            f"http://localhost:5173/payment/status?order_id={order_id}&status=failed"
        )

    return Response(
        {
            "order_id": order_id,
            "status": transaction.status,
            "redirect_url": redirect_url,
        }
    )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def my_trips(request):
    bookings = UserBooks.objects.filter(user=request.user).select_related(
        "flight", "transaction"
    )

    if not bookings.exists():
        return Response({"message": "You have no booked flights yet."})

    serializer = MyTripSerializer(bookings, many=True)
    return Response(serializer.data)
