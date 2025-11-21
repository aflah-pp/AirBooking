## FrontEnd Code Examples

### App Routing (`src/App.jsx`)

```jsx
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Footer, Header, PageNotFound } from './components'
import PaymentInitiating from './pages/transaction/PaymentInitiating'
import PaymentStatus from './pages/transaction/PaymentStatus'
import ProtectedRoutes from './routes/ProtectedRoute'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import { AuthProvider } from './context/AuthContext'
import AdminDashboard from './pages/AdminDashboard'
import { FlightDetails } from './pages'
import MyTrips from './pages/Booked/MyTrips'
import BoardingPass from './components/BoardingPass'
import FlightHome from './pages/FlightHome'
import Contact from './pages/Contact.jsx'
import { RoomProvider } from './context/RoomContext'
import HotelDetail from './pages/HotelDetails'
import RoomDetail from './pages/RoomDetail'
import ReserveTicket from './components/ReserveTicket'
import HotelHome from './pages/HotelHome'
import Home from './pages/Home'
import FlightAdmin from './pages/admin/FlightAdmin.jsx'
import AdminRoute from './routes/AdminRoute.jsx'

const App = () => {
  return (
    <main className="">
      <AuthProvider>
        <RoomProvider>
          <BrowserRouter>
            <Header />

            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path={'/'} element={<Home />} />
              <Route element={<ProtectedRoutes />}>
                <Route element={<AdminRoute />}>
                  <Route path="/admin" element={<AdminDashboard />} />
                  <Route path="/admin/flight-admin" element={<FlightAdmin />} />
                </Route>

                <Route path={'/hotels'} element={<HotelHome />} />
                <Route path={'/hotels/:id'} element={<HotelDetail />} />
                <Route path={'/rooms/:id'} element={<RoomDetail />} />
                <Route path={'/my-trips'} element={<MyTrips />} />
                <Route path="/boarding-pass" element={<BoardingPass />} />
                <Route path="/reservation-ticket" element={<ReserveTicket />} />
                <Route path={'/payment'} element={<PaymentInitiating />} />
                <Route path={'/payment/status'} element={<PaymentStatus />} />
                <Route path={'/flights'} element={<FlightHome />} />
                <Route path={'/flights/:id'} element={<FlightDetails />} />
                <Route path={'/contact'} element={<Contact />} />
              </Route>
              <Route path={'*'} element={<PageNotFound />} />
            </Routes>

            <Footer />
          </BrowserRouter>
        </RoomProvider>
      </AuthProvider>
    </main>
  )
}

export default App
```

---

### Room Listing (`src/components/Flights.jsx`)

```jsx
import { SpinnerDotted } from 'spinners-react'
import FlightCard from './Flight'
import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext'
import { PlaneTakeoff, Loader2 } from 'lucide-react'
import { BsAirplane } from 'react-icons/bs'

const Flights = () => {
  const { flights, getFlights } = useContext(AuthContext)

  const [initialLoadComplete, setInitialLoadComplete] = useState(false)

  useEffect(() => {
    const loadFlights = async () => {
      await getFlights()
      setInitialLoadComplete(true)
    }

    loadFlights()
  }, [])

  const isLoading = !initialLoadComplete

  if (isLoading && flights.length === 0) {
    return (
      <div className="fixed inset-0 bg-gray-900/90 z-50 grid place-items-center">
        <Loader2 size={60} color="#fff" className="animate-spin" />
      </div>
    )
  }

  const noFlightsFound = flights && flights.length === 0

  if (noFlightsFound) {
    return (
      <section className="relative py-24 mt-30 min-h-[60vh] flex items-center justify-center bg-gray-950 overflow-hidden">
        <BsAirplane className="absolute text-gray-800 text-[250px] sm:text-[350px] md:text-[500px] opacity-20 rotate-45 z-0" />
        <div className="relative flex flex-col items-center justify-center text-center p-10 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl max-w-lg mx-auto z-10">
          <PlaneTakeoff size={60} className="text-indigo-500 mb-4" />
          <h2 className="font-primary text-3xl font-bold text-white mb-2">
            No Flights Available
          </h2>
          <p className="text-gray-400 text-lg">
            We couldn't find any flights matching your criteria right now.
            Please try a different search or check back later.
          </p>
          <button
            onClick={() => getFlights()}
            className="mt-6 px-6 py-2.5 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-500 transition shadow-lg"
          >
            Try Refreshing
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="relative py-24 min-h-screen md:mt-30 mt-0 bg-gray-900 overflow-hidden">
      <BsAirplane className="absolute text-gray-800 text-[250px] sm:text-[350px] md:text-[500px] opacity-20 -rotate-12 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0" />

      <div className="container mx-auto px-4 lg:px-0 pt-10 relative z-10">
        <div className="text-center mb-12">
          <p className="font-tertiary uppercase text-sm tracking-[6px] text-indigo-400">
            AirBooking
          </p>
          <h2 className="font-primary text-4xl font-extrabold text-white">
            Book Your Tickets
          </h2>
        </div>

        <div className="flex flex-col gap-6 max-w-5xl mx-auto">
          {flights.map(flight => (
            <FlightCard key={flight.id} flight={flight} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Flights
```

---

### Booking Form Snippet (`src/components/BookForm.jsx`)

```jsx
import { CheckIn, CheckOut, AdultsDropdown, KidsDropdown } from '.'

const BookForm = () => (
  <form>
    <CheckIn />
    <CheckOut />
    <AdultsDropdown />
    <KidsDropdown />
    <button type="submit">Book Now</button>
  </form>
)
export default BookForm
```

---

## Backend Code Examples

### Flights CRUD View (`flights/views.py/`)

```py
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

```

### Transaction Model (`transaction/model.py/`)

```py
from django.utils import timezone
from django.conf import settings
from django.db import models
import uuid
from flight.models import Flight


class Transaction(models.Model):
    STATUS_CHOICES = (
        ("pending", "Pending"),
        ("completed", "Completed"),
        ("failed", "Failed"),
    )

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    flight = models.ForeignKey(Flight, on_delete=models.CASCADE)
    ref = models.CharField(max_length=100, unique=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="pending")
    created_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"{self.user.username} - {self.flight}"


class UserBooks(models.Model):
    flight = models.ForeignKey(Flight, on_delete=models.CASCADE)
    transaction = models.ForeignKey(
        Transaction, on_delete=models.CASCADE, related_name="bookings"
    )
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="order_items"
    )

    def __str__(self):
        return f"{self.user.username} booked {self.flight}"

```

### User View (`user/views.py`)

```py
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework import status
from .serializer import RegisterUserSerializer, UserSerializer
from .models import CustomUser
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
from .tasks import send_approval_email, send_rejection_email


@api_view(["POST"])
@permission_classes([AllowAny])
def login_user(request):
    email = request.data.get("email")
    password = request.data.get("password")

    if not email or not password:
        return Response(
            {"error": "Email and password are required."},
            status=status.HTTP_400_BAD_REQUEST,
        )

    user = authenticate(request, username=email, password=password)

    if user is None:
        return Response(
            {"error": "Invalid email or password."},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    # ✅ Only block unapproved normal users
    if not user.is_admin and not user.is_approved:
        return Response(
            {"message": "Your account is pending admin approval."},
            status=status.HTTP_403_FORBIDDEN,
        )

    # ✅ Create JWT tokens
    refresh = RefreshToken.for_user(user)
    access_token = str(refresh.access_token)

    return Response(
        {
            "access_token": access_token,
            "refresh_token": str(refresh),
            "username": user.username,
            "role": user.role,
            "message": "Login successful.",
        },
        status=status.HTTP_200_OK,
    )


@api_view(["POST"])
@permission_classes([AllowAny])
def register_user(request):
    serializer = RegisterUserSerializer(data=request.data)

    if serializer.is_valid():
        user = serializer.save()
        return Response(
            {"message": "User registered successfully! Wait for admin's Approval"},
            status=status.HTTP_201_CREATED,
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(["GET"])
@permission_classes([IsAdminUser])
def all_users(request):
    users = CustomUser.objects.filter(role="USER")

    serializer = UserSerializer(users, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([IsAdminUser])
def user_application(request):
    users = CustomUser.objects.filter(is_approved=False, role="USER")

    serializer = UserSerializer(users, many=True)
    return Response(serializer.data, status=status.HTTP_200_OK)


@api_view(["POST"])
@permission_classes([IsAdminUser])
def approve_user(request, pk):
    try:
        user = CustomUser.objects.get(pk=pk)
    except CustomUser.DoesNotExist:
        return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

    if user.is_approved:
        return Response(
            {"message": "User already approved."}, status=status.HTTP_400_BAD_REQUEST
        )

    user.is_approved = True
    user.save()

    # Trigger email async
    send_approval_email.delay(user.email, user.username)

    return Response(
        {"message": f"{user.email} approved successfully and notified via email."},
        status=status.HTTP_200_OK,
    )


@api_view(["POST"])
@permission_classes([IsAdminUser])
def reject_user(request, pk):
    try:
        user = CustomUser.objects.get(pk=pk)
    except CustomUser.DoesNotExist:
        return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)

    if not user.is_approved:
        user.delete()
        # Trigger email async
        send_rejection_email.delay(user.email, user.username)
        return Response(
            {"message": f"{user.email} rejected and notified via email."},
            status=status.HTTP_200_OK,
        )

    return Response(
        {"message": "User was already approved, cannot reject."}, status=400
    )

```
