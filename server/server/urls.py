from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

# from .views import predict_flight_price, predict_room_price

urlpatterns = [
    path("admin/", admin.site.urls),
    path("auth/", include("user.urls")),
    path("flights/", include("flight.urls")),
    path("transaction/", include("transaction.urls")),
    path("hotel/", include("hotel.urls")),
    # path("hotel/predict-room/", predict_room_price),
    # path("flight/predict/", predict_flight_price),
]
urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
