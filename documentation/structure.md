## 📁 Project Structure

## Backend

```
📦 server/
│
├── 📂 flight/                       # Flight management domain
│   ├── 📂 management/
│   │   └── 📂 commands/
│   │       └── 📜 auto_flights.py   # Custom Django command to auto-seed flights
│   ├── 📂 migrations/                # Auto-generated DB schema history
│   ├── 📜 admin.py                   # Django admin integration
│   ├── 📜 apps.py                    # App registration
│   ├── 📜 models.py                  # Flight + FlightDetails models
│   ├── 📜 serializers.py             # Convert models ↔ JSON for REST API
│   ├── 📜 urls.py                    # Flight API routes
│   └── 📜 views.py                   # Controllers (search, filter, CRUD)
│
├── 📂 hotel/                        # Hotel/Rooms booking domain
│   ├── 📂 migrations/
│   ├── 📜 admin.py
│   ├── 📜 apps.py
│   ├── 📜 models.py                  # Hotel, Room, Reservation models
│   ├── 📜 serializers.py
│   ├── 📜 tasks.py                   # Celery async hotel tasks (reserved email sending)
│   ├── 📜 urls.py
│   └── 📜 views.py                   # Hotel listing, room availability, booking
│
├── 📂 media/                        # Uploaded user & hotel assets
│   ├── 📂 hotel_images/
│   ├── 📂 images/
│   └── 📂 room_images/
│
├── 📂 ml/                           # Machine Learning utilities
│   └── 📜 price_predictor.py         # Basic model for trend-based price prediction
│
├── 📂 templates/
│   └── 📂 emails/                   # All HTML templates for email notifications
│       ├── 📜 approval_email.html
│       ├── 📜 rejection_email.html
│       └── 📜 reserve_approve.html
│
├── 📂 server/                       # Django project root
│   ├── 📜 asgi.py                    # ASGI config for async servers
│   ├── 📜 celery.py                  # Celery app bootloader
│   ├── 📜 settings.py                # Global Django configuration
│   ├── 📜 urls.py                    # Global route includer
│   └── 📜 wsgi.py                    # WSGI entrypoint for gunicorn/uvicorn
│
├── 📂 transaction/                  # Payments, reservations & invoices
│   ├── 📂 migrations/
│   ├── 📜 admin.py
│   ├── 📜 apps.py
│   ├── 📜 tasks.py                   # Async tasks (price predicting using transaction model history)
│   ├── 📜 models.py                  # Payment mockup model
│   ├── 📜 serializers.py
│   ├── 📜 urls.py
│   └── 📜 views.py                   # Mock Payment APIs
│
└── 📂 user/                         # Authentication & authorization
    ├── 📂 migrations/
    ├── 📜 admin.py
    ├── 📜 apps.py
    ├── 📜 models.py                  # Custom user,
    ├── 📜 serializers.py             # Login/Register serializers
    ├── 📜 tasks.py                   # approval & rejection workflows
    ├── 📜 urls.py
    └── 📜 views.py                   # Auth endpoints (JWT login, register, admin actions)


```

## Frontend

```
AIRbooking/
┗━━ frontend/
    ┣━━ public/               # Static files served directly (favicon, SVGs)
    ┣━━ src/
    │   ┣━━ assets/           # Images, icons, logos
    │   ┣━━ components/       # Reusable UI elements (Cards, Forms, Navbars)
    │   ┣━━ constants/        # Configs, API endpoints, static lists
    │   ┣━━ context/          # Global state (Auth, Booking, Search contexts)
    │   ┣━━ pages/            # Route-bound screens (Home, Flights, Hotels, MyTrips)
    │   ┣━━ routes/           # App routing logic + route guards
    │   ┣━━ services/         # API clients and business logic (Axios abstraction)
    │   ┣━━ utils/            # Helpers: date utils, formatters, validation
    │   ┣━━ App.jsx           # App shell + providers + routing
    │   ┣━━ index.css         # Global Tailwind & reset styles
    │   ┗━━ main.jsx          # React root entry
    ┣━━ .env                  # Environment variables (DO NOT COMMIT)
    ┣━━ README.md             # Documentation
    ┣━━ eslint.config.js      # Code linting + style consistency
    ┣━━ index.html            # Main HTML template (Vite)
    ┣━━ package.json          # Dependencies + scripts
    ┗━━ vite.config.js        # Vite configuration and alias paths

```

---

## Backend Folder-by-Folder Explanation

### 📂 flight/

Handles everything related to flights.

**File Purpose**:-

- **models.py** - Defines robust, normalized flight data models (Flight, FlightDetails).
- **serializers.py** - Converts ORM objects to JSON, applies validations.
- **views.py** - Handles flight search, filters, pagination, admin CRUD.
- **management/commands/auto_flights.py** - seeds the DB with flights automatically.
- **urls.py** - Routes for search, list, create, update.

Why separate app?

Flights are a big module with its own logic → should be isolated for scalability.

### 📂 hotel/

- Handles hotels, rooms, amenities & availability.

- Room availability logic

- Celery tasks for room reserve email

Why separate?

Hotels operate very differently from flights → avoids mixing logic.

### 📂 media/

Physical storage for all uploaded files.

- Hotel images

- User profile pics

Why?
Keeps static storage separate from code for deployments.

### 📂 ml/

Machine Learning module for price prediction.

- Reads transaction frequency

- Generates a basic trend score

- Predicts price → returns dynamic pricing

Why separate app?

ML logic should NEVER pollute business logic views.

### 📂 templates/emails/

All email templates isolated for maintainability.

- Approval

- Rejection

- Reservation Confirmation

Why?

Changing email design shouldn't touch backend code.

### 📂 server/

The main Django project core.

File Reason

- **settings.py** - Central config: apps, middleware, DB, CORS, Celery, Redis.
- **urls.py** - Root URL dispatcher.
- **celery.py** - Async task handler (emails, auto-cleanup, admin notifications).
- **asgi.py/wsgi.py** - Deployment entrypoints.

This is the real heart of the application.

### 📂 transaction/

Deals with:

- Payment methods and logs

Why separate module?
Money-related logic should be isolated for auditing & security.

### 📂 user/

Custom authentication system.
Includes:

- Register

- Login (JWT)

- Admin approval workflow

- Celery email for approval/rejection

Why separate?
User handling is a core domain requiring focus.

---

## 🧭 Frontend Folder-by-Folder Explanation

### 📂 public/

Static files served directly without bundling.
Used for:

- favicon.ico
- static .svg logos
- manifest files
- Why: Browser aggressively caches files here → faster loading.

### 📂 src/

- Main application code.

#### 📂 assets/

All static visual content:

- PNG / JPG images
- SVG icons
- logos

Reason: Keeps UI assets isolated from logic.

#### 📂 components/

A library of reusable building blocks.

Examples:

- FlightCard.jsx
- HotelCard.jsx
- SearchForm.jsx
- Navbar.jsx
- Footer.jsx

Why:
Shared, atomic UI → fewer bugs, faster development, consistent UX.

#### 📂 constants/

Centralized config.

Examples:

- slider data

Why: Prevents hardcoded values scattered everywhere.

#### 📂 context/

React Context API for global state.

Used for:

- Authentication
- Booking flow
- Search state
- and more

Why: Eliminates prop drilling → cleaner architecture.

#### 📂 pages/

Each file here is a full route/screen.

Examples:

- /Home.jsx
- /FlightSearch.jsx
- /HotelSearch.jsx
- /MyTrips.jsx
- /Checkout.jsx

Why: Separation between UI components vs. high-level route views.

#### 📂 routes/

Contains routing logic:

- Protected routes

Why: protected navigation → easier maintenance.

#### 📂 services/

config main API url through Axios abstraction.

Examples:

- api.jsx

Why: repeating backend url in each api call is not good.

#### 📂 utils/

Pure helper functions.

Includes:

- ScrolltoTop.js

Why: Reusable, testable logic outside UI.

#### App.jsx

App entry shell:

- wraps providers
- loads routes

global layout container

#### main.jsx

Mounts React into DOM.
Starts the entire frontend.

#### .env

Sensitive configs including:

- Secure keys
- Backend endpoints

⚠️ Never commit this file.
