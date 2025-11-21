from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAdminUser, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from ml.price_predictor import predict_price
from .models import Flight, FlightDetail
from .serializers import FlightListSerializer, FlightDetailSerializer


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_flights(request):
    flights = Flight.objects.all()
    serializer = FlightListSerializer(flights, many=True)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_flight_detail(request, pk):
    try:
        flight = FlightDetail.objects.get(id=pk)
    except Flight.DoesNotExist:
        return Response({"error": "Flight not found"}, status=404)

    serializer = FlightDetailSerializer(flight)
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAdminUser])
def add_flight(request):
    serializer = FlightListSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["PUT"])
@permission_classes([IsAdminUser])
def update_flight(request, id):
    try:
        flight = Flight.objects.get(id=id)
    except Flight.DoesNotExist:
        return Response({"error": "Flight not found"}, status=404)

    serializer = FlightListSerializer(flight, data=request.data, partial=True)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors, status=400)


@api_view(["DELETE"])
@permission_classes([IsAdminUser])
def delete_flight(request, id):
    try:
        flight = Flight.objects.get(id=id)
    except Flight.DoesNotExist:
        return Response({"error": "Flight not found"}, status=404)

    flight.delete()
    return Response({"message": "Flight deleted"}, status=200)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def filter_flights(request):
    qs = Flight.objects.all()

    depart_city = request.GET.get("depart_city")
    arrival_city = request.GET.get("arrival_city")
    date = request.GET.get("date")

    if depart_city:
        qs = qs.filter(depart_city__iexact=depart_city)

    if arrival_city:
        qs = qs.filter(arrival_city__iexact=arrival_city)

    if date:
        qs = qs.filter(depart_date=date)

    serializer = FlightListSerializer(qs, many=True)
    return Response(serializer.data)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def flight_price_prediction(request, flight_id):
    try:
        flight = Flight.objects.get(id=flight_id)
    except Flight.DoesNotExist:
        return Response({"error": "Flight not found"}, status=404)

    predicted_price = predict_price(flight)
    if predicted_price is None:
        return Response({"error": "Model not trained"}, status=500)

    suggestion = "Book Now ✅" if predicted_price > float(flight.price) else "Wait ⏳"

    return Response(
        {
            "flight_id": flight.id,
            "current_price": float(flight.price),
            "predicted_price": predicted_price,
            "suggestion": suggestion,
        }
    )
