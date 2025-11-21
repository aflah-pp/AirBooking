from django.urls import path
from . import views

urlpatterns = [
    path("all/", views.get_flights, name="all_flights"),
    path("add/", views.add_flight, name="add_flights"),
    path("update/<int:id>/", views.update_flight, name="update_flights"),
    path("delete/<int:id>/", views.delete_flight, name="delete_flights"),
    path("filter/", views.filter_flights, name="filter_flights"),
    path("detail/<int:pk>/", views.get_flight_detail, name="filter_flights"),
    path(
        "<int:flight_id>/predict_price/",
        views.flight_price_prediction,
        name="predict-price",
    ),
]
