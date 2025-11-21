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
