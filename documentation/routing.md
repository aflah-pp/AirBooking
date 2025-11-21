## 🌐 Pages & Routing

This application uses React Router DOM v6 with:

- Nested routes

- Protected/private routes

- Context providers wrapping the entire app

- Clean separation of public vs authenticated pages

## 🗺️ Route List (Based on Your Real App)

### 🏠 Public Routes

**/** - Home Landing page with hero sliders

**/login** - Login page

**/register** - User sign-up

**404** - Fallback for unmatched routes

## 🔐 Protected Routes (Requires Auth )

### 🎛️ Dashboard & Admin

**/admin** - Global admin controls

**/admin/flight-admin** - Flight creation/editing dashboard

### 🛏️ Hotels & Rooms

**/hotels** - All hotels listing

**/hotels/:id** - Hotel full detail page

**/rooms/:id** - Room details (photos, amenities, price)

### ✈️ Flights

**/flights** - Flight search + filters page

**/flights/:id** - Individual flight detail + booking

### 📃 Tickets & Bookings

**/my-trips** - User’s booked trips (hotel + flight)

**/boarding-pass** - Generated boarding pass (flight)

**/reservation-ticket** - Reservation ticket (hotel/room)

### 💳 Transactions

**/payment** - Mock payment gateway

**/payment/status** - Success/failure callback result

### ☎️ Contact

**/contact** - User support / contact form
