from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from hotel.tasks import send_reservation_email

from .models import Hotel, Room, Reservation
from .serializers import (
    HotelListSerializer,
    RoomListSerializer,
    RoomDetailSerializer,
    ReservationSerializer,
    ReservationDetailSerializer,
)


@api_view(["GET"])
def hotel_list(request):
    hotels = Hotel.objects.all()
    serializer = HotelListSerializer(hotels, many=True, context={"request": request})
    return Response(serializer.data)


@api_view(["GET"])
def room_list(request, hotelId):
    # Check hotel exists
    if not Hotel.objects.filter(id=hotelId).exists():
        return Response({"error": "Hotel not found"}, status=404)

    rooms = Room.objects.filter(hotel_id=hotelId)
    serializer = RoomListSerializer(rooms, many=True, context={"request": request})
    return Response(serializer.data)


@api_view(["GET"])
def room_list_all(request):
    rooms = Room.objects.all()
    serializer = RoomListSerializer(rooms, many=True, context={"request": request})
    return Response(serializer.data)


@api_view(["GET"])
def room_detail(request, pk):
    try:
        room = Room.objects.get(id=pk)
    except Room.DoesNotExist:
        return Response({"error": "Room not found"}, status=404)

    serializer = RoomDetailSerializer(room, context={"request": request})
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_reservation(request):
    data = request.data
    data["user"] = request.user.id

    serializer = ReservationSerializer(data=data)
    if serializer.is_valid():
        reservation = serializer.save()

        # Trigger email task
        send_reservation_email.delay(
            user_email=request.user.email,
            username=request.user.username,
            room_name=reservation.room.name,
            hotel_name=reservation.hotel.name,
            start_date=reservation.start_date,
            end_date=reservation.end_date,
        )

        return Response(serializer.data, status=status.HTTP_201_CREATED)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
def reserve_list(request):
    user = request.user
    reservation = Reservation.objects.filter(user=user)
    serializer = ReservationDetailSerializer(reservation, many=True)
    return Response(serializer.data)


@api_view(["GET"])
def room_booked_dates(request, room_id):
    try:
        room = Room.objects.get(id=room_id)
    except Room.DoesNotExist:
        return Response({"error": "Room not found"}, status=404)

    reservations = room.reservations.all()
    booked_dates = []

    for res in reservations:
        booked_dates.append(
            {
                "start_date": res.start_date,
                "end_date": res.end_date,
            }
        )

    return Response({"room": room.name, "booked_dates": booked_dates})
