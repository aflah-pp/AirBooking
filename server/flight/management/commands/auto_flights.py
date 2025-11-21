from django.core.management.base import BaseCommand
from django.utils.dateparse import parse_time
from flight.models import Flight, FlightDetail
from datetime import datetime, timedelta
import random


# Kerala airports boosted
AIRPORTS = [
    "COK",  # Kochi
    "TRV",  # Trivandrum
    "CCJ",  # Calicut
    "CNN",  # Kannur
    "DEL",
    "BOM",
    "BLR",
    "MAA",
    "HYD",
    "CCU",
    "AMD",
]

# Airport readable names
AIRPORT_NAMES = {
    "COK": " Kochi",
    "TRV": "Thiruvananthapuram",
    "CCJ": "Kozhikode",
    "CNN": "Kannur",
    "DEL": "Delhi",
    "BOM": "Mumbai",
    "BLR": "Bengaluru",
    "MAA": "Chennai",
    "HYD": "Hyderabad",
    "CCU": "Kolkata",
    "AMD": "Ahmedabad",
}

MAX_FLIGHTS = 100


class Command(BaseCommand):
    help = (
        "Generate 100 India-to-India flights (Tomorrow → Dec 31) with Kerala priority"
    )

    def handle(self, *args, **kwargs):
        self.stdout.write(self.style.WARNING("Generating flights…"))

        Flight.objects.all().delete()

        today = datetime.now().date()
        end_of_dec = datetime(today.year, 12, 31).date()

        saved = 0

        while saved < MAX_FLIGHTS:

            # Kerala weighted priority (more chances)
            from_code = random.choices(
                AIRPORTS, weights=[5, 5, 5, 5, 1, 1, 1, 1, 1, 1, 1]
            )[0]
            to_code = random.choices(
                AIRPORTS, weights=[5, 5, 5, 5, 1, 1, 1, 1, 1, 1, 1]
            )[0]

            if from_code == to_code:
                continue

            depart_date = today + timedelta(
                days=random.randint(1, (end_of_dec - today).days)
            )

            # Flight times
            depart_time = parse_time(f"{random.randint(0, 23)}:{random.randint(0, 59)}")

            duration_hours = random.randint(1, 4)
            duration_minutes = random.choice([0, 15, 30, 45])

            arrival_time = (
                datetime.combine(datetime.today(), depart_time)
                + timedelta(hours=duration_hours, minutes=duration_minutes)
            ).time()

            next_day = arrival_time < depart_time
            arrive_date = depart_date + timedelta(days=1) if next_day else depart_date

            duration = timedelta(hours=duration_hours, minutes=duration_minutes)

            airline = random.choice(["IndiGo", "Air India", "Vistara", "Akasa Air"])
            flight_no = f"{airline[:2].upper()}{random.randint(100, 999)}"

            price = random.randint(2500, 12000)
            stops = random.choice([0, 1])

            # SAVE FLIGHT
            flight = Flight.objects.create(
                airline=airline,
                flight_no=flight_no,
                depart_time=depart_time,
                arrival_time=arrival_time,
                depart_city=AIRPORT_NAMES[from_code],
                arrival_city=AIRPORT_NAMES[to_code],
                duration=duration,
                depart_date=depart_date,
                arrive_date=arrive_date,
                stops=stops,
                status="scheduled",
                arrive_next_day=next_day,
                price=price,
            )

            # SAVE DETAILS
            FlightDetail.objects.create(
                flight=flight,
                description=f"{airline} {flight_no} details",
                free_carry_on_bags=random.choice([True, False]),
                meal=random.choice([True, False]),
                boarding_pass=True,
                on_time_ranking=random.choice([True, False]),
                refund=random.choice([True, False]),
            )

            saved += 1
            self.stdout.write(
                self.style.SUCCESS(
                    f"{saved}/100 → {airline} {flight_no} | {from_code}->{to_code}"
                )
            )

        self.stdout.write(self.style.SUCCESS("Done! 100 flights created."))
