from django.db import models

STATUS_CHOICES = (
    ("canceled", "Canceled"),
    ("delayed", "Delayed"),
    ("unknown", "Unknown"),
    ("scheduled", "Scheduled"),
    ("on_time", "On Time"),
)

STOP_CHOICES = (
    (0, "Direct"),
    (1, "1 Stop"),
    (2, "2 Stops"),
    (3, "3 Stops"),
    (4, "More than 3"),
)


class Flight(models.Model):
    airline = models.CharField(max_length=50)
    flight_no = models.CharField(max_length=20)
    depart_time = models.TimeField()
    arrival_time = models.TimeField()
    depart_city = models.CharField(max_length=50)
    arrival_city = models.CharField(max_length=50)
    duration = models.DurationField()
    depart_date = models.DateField()
    arrive_date = models.DateField()
    stops = models.PositiveIntegerField(choices=STOP_CHOICES)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    arrive_next_day = models.BooleanField(default=False)
    price = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"{self.airline} - {self.flight_no}"


class FlightDetail(models.Model):
    flight = models.ForeignKey(Flight, on_delete=models.CASCADE)
    description = models.CharField(max_length=100)
    free_carry_on_bags = models.BooleanField(default=False)
    meal = models.BooleanField(default=False)
    boarding_pass = models.BooleanField(default=False)
    on_time_ranking = models.BooleanField(default=False)
    refund = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.flight.airline}'s Detail"
