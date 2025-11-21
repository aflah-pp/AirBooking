# 🧠 Backend Functionality — Production Documentation

---

# 🏨 Hotels & Rooms Module

## 🔗 Hotel & Room Endpoints

| Endpoint                              | Method | Description                 |
| ------------------------------------- | ------ | --------------------------- |
| `/api/hotel/all/`                     | GET    | List all hotels             |
| `/api/hotel/rooms/<hotelId>/`         | GET    | List rooms of a hotel       |
| `/api/hotel/rooms/all/`               | GET    | List all rooms              |
| `/api/hotel/rooms/<pk>/details/`      | GET    | Room details + hotel info   |
| `/api/hotel/reserve/`                 | POST   | Create reservation          |
| `/api/hotel/my-reserve/`              | GET    | List user reservations      |
| `/api/hotel/rooms/<id>/booked-dates/` | GET    | Fetch booked dates for room |

---

## 🏨 Hotel Serializers

| Serializer                | Purpose             | Fields                                       |
| ------------------------- | ------------------- | -------------------------------------------- |
| **HotelListSerializer**   | Lightweight listing | `id`, `name`, `location`, `contact`, `image` |
| **HotelDetailSerializer** | Full hotel details  | `__all__`                                    |

---

## 🛏️ Room Serializers

| Serializer               | Purpose       | Notes                                                       |
| ------------------------ | ------------- | ----------------------------------------------------------- |
| **RoomListSerializer**   | Simple list   | Name, price, image, size, max_person                        |
| **RoomDetailSerializer** | Detailed view | Nested `HotelDetailSerializer`, amenities, images, capacity |

---

# 📅 Reservations Module

## 🔗 Reservation Endpoint

| Endpoint              | Method | Description          |
| --------------------- | ------ | -------------------- |
| `/api/hotel/reserve/` | POST   | Create a reservation |

Serializer → **ReservationSerializer**

---

## 🔍 Reservation Validation Rules

| Rule                         | Condition                                      | Error Message                                             |
| ---------------------------- | ---------------------------------------------- | --------------------------------------------------------- |
| Start date cannot be past    | `start < today`                                | `"Start date cannot be in the past."`                     |
| End date must be after start | `start >= end`                                 | `"End date must be after start date."`                    |
| Prevent overlaps             | Overlap where: `start < end` AND `end > start` | `"This room is already reserved for the selected dates."` |

---

## 📦 ReservationDetailSerializer

| Field   | Serializer Used     |
| ------- | ------------------- |
| `hotel` | HotelListSerializer |
| `room`  | RoomListSerializer  |

Used for displaying user bookings with essential info.

---

# ✈️ Flight Module

## 🔗 Flight Endpoints

| Endpoint                          | Method | Description           |
| --------------------------------- | ------ | --------------------- |
| `/api/flight/all/`                | GET    | List flights          |
| `/api/flight/add/`                | POST   | Add flight            |
| `/api/flight/update/<id>/`        | PUT    | Update flight         |
| `/api/flight/delete/<id>/`        | DELETE | Delete flight         |
| `/api/flight/filter/`             | GET    | Filter/search         |
| `/api/flight/detail/<id>/`        | GET    | Full flight + details |
| `/api/flight/<id>/predict_price/` | GET    | Predict flight price  |

---

## ✈️ Flight Model Breakdown

| Field                      | Description          |
| -------------------------- | -------------------- |
| airline                    | Airline name         |
| flight_no                  | Flight number        |
| depart_time / arrival_time | Times                |
| depart_city / arrival_city | Locations            |
| duration                   | Travel duration      |
| depart_date / arrive_date  | Dates                |
| arrive_next_day            | Boolean              |
| stops                      | Number of stops      |
| status                     | Active/Cancelled etc |
| price                      | Decimal              |

---

# 🛫 Flight Detail Model

| Field              | Meaning       |
| ------------------ | ------------- |
| description        | Small summary |
| free_carry_on_bags | Boolean       |
| meal               | Boolean       |
| boarding_pass      | Boolean       |
| on_time_ranking    | Boolean       |
| refund             | Boolean       |

---

# 🤖 Machine Learning Model (Flight Price Prediction)

Model File → `ml/flight_price_model.pkl`

Training Function → `train_price_model()`

## 🧩 Features Used

| Feature         | Type        | Description       |
| --------------- | ----------- | ----------------- |
| depart_city     | Categorical | One-hot encoded   |
| arrival_city    | Categorical | One-hot encoded   |
| depart_date_num | Integer     | Days until flight |
| stops           | Integer     | Number of stops   |

---

## ML Workflow

| Step            | Description                        |
| --------------- | ---------------------------------- |
| Collect data    | `Transaction` + related flight     |
| Build DataFrame | Extract meaningful features        |
| One-hot encode  | Cities encoded to vectors          |
| Train model     | `RandomForestRegressor`            |
| Save model      | Pickle to disk                     |
| Predict         | Match training columns + run model |

Return → `round(predicted, 2)`

---

# 📧 Celery Email System

Handles **approval/rejection emails** with inline images.

## Tasks

| Task                   | Purpose            | Template               | Image          |
| ---------------------- | ------------------ | ---------------------- | -------------- |
| `send_approval_email`  | Email on approval  | `approval_email.html`  | `approved.jpg` |
| `send_rejection_email` | Email on rejection | `rejection_email.html` | `rejected.jpg` |

Uses:

- HTML + text version
- Embedded image via MIME
- Celery async queue

---

# 👥 User Authentication + Admin System

## 🔗 Auth Endpoints

| Endpoint                        | Method | Description          |
| ------------------------------- | ------ | -------------------- |
| `/api/auth/login/`              | POST   | Login                |
| `/api/auth/register/`           | POST   | Register             |
| `/api/auth/users/all/`          | GET    | List all users       |
| `/api/auth/users/pending/`      | GET    | Pending approvals    |
| `/api/auth/users/approve/<id>/` | POST   | Approve user + email |
| `/api/auth/users/reject/<id>/`  | POST   | Reject user + email  |

---
