from django.contrib import admin
from .models import Flight, FlightDetail

admin.site.register([Flight, FlightDetail])
