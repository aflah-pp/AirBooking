## 🚀 Components Overview
```
📦 components
┣ 📜 AllUserTable.jsx
┣ 📜 BoardingPass.jsx
┣ 📜 BookForm.jsx
┣ 📜 Flight.jsx
┣ 📜 Flights.jsx
┣ 📜 Footer.jsx
┣ 📜 Header.jsx
┣ 📜 HeroSliderFlight.jsx
┣ 📜 HeroSliderHotel.jsx
┣ 📜 Hotel.jsx
┣ 📜 Hotels.jsx
┣ 📜 PageNotFound.jsx
┣ 📜 PendingUsersTable.jsx
┣ 📜 ReserveTicket.jsx
┣ 📜 RoomCard.jsx
┗ 📜 index.js
```
🧩 Component-by-Component Breakdown

### 📌 Header

- A clean, reusable top navigation bar.

- Contains logo, menu links, profile dropdown.

- Handles dynamic auth state (logged in vs guest).

- Uses Tailwind for responsive behavior.

### 📌 Footer

- Simple footer containing:

  - Credits

  - Links

### 📌 HeroSliderFlight / HeroSliderHotel

Two separate sliders:

**HeroSliderFlight.jsx** → Highlights page details and deals.

**HeroSliderHotel.jsx** → Highlights page details and deals.

Both built with Swiper for:

- autoplay

- fade effect

- responsive banners

- CTA overlays

### 📌 BookForm

The core search form for flights.

Contains:

- date
- from/to city

### 📌 Flights

Parent list component that:

- fetches flight data

- applies filters/pagination

- maps data into individual <Flight /> components

### 📌 Flight

Single flight card showing:

- airline

- timings

- duration

- price

- “View / Book” actions

### 📌 Hotels

Equivalent to Flights.jsx but for hotels.

- fetches hotel list

- renders <Hotel /> components

- shows spinners + error UI

### 📌 Hotel

Single hotel card showing:

- hotel image

- rating

- price per night

- location

- call to action

### 📌 RoomCard

Detailed room component showing:

- photos

- amenities

- price/night

- book button

### 📌 ReserveTicket

Used after booking to show:

- reservation summary

- booking ID

- hotel details

- total cost

### 📌 BoardingPass

Used for flight bookings.

Contains:

- QR code
- passenger name

- flight number
- seat

- departure & arrival

### 📌 PendingUsersTable

Admin-only table for:

- viewing pending registrations

- approving/rejecting

- triggers email via Celery

### 📌 AllUserTable

Admin access to all users:

- name, email, role

- actions: block/delete

### 📌 PageNotFound

404 fallback.

Shows:

- Minimal UI

- Navigation back home

### 📌 index.js

Exports all components from one place → allows clean imports:

```bash
import { Header, Footer } from "../components"
```
