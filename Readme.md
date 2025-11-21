<h1 align="center">✈️ AirBooking — Full-Stack Flight & Hotel Booking Platform</h1>

<p align="center">
  A modern, production-grade travel booking system built with
  <strong>React + Vite + TailwindCSS</strong> on the frontend and
  <strong>Django REST Framework</strong> on the backend.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61dafb?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/Backend-Django%20REST-092e20?style=for-the-badge"/>
  <img src="https://img.shields.io/badge/UI-TailwindCSS-38bdf8?style=for-the-badge"/>

</p>

---

## 📌 Overview

**AirBooking** is a full-stack travel booking application designed to showcase real-world engineering skills including:

- Frontend UI/UX engineering
- Backend API architecture
- Database design
- State management
- Authentication
- Search & filtering logic
- Reusable component-driven development
- Integration between React and Django REST

This project mimics modern travel platforms (like Booking.com, MakeMyTrip) but simplified into a clean and efficient structure.

---

## 📚 Table of Contents

- [Project Summary](#project-summary)
- [Features](./documentation/Features.md)
- [Tech Stack & Keywords](./documentation/stack.md)
- [Project Structure](./documentation/structure.md)
- [Components Overview](./documentation/overview.md)
- [Pages & Routing](./documentation/routing.md)
- [Backend Walkthrough](./documentation/walkthrough.md)
- [How to Run](./documentation/startInstruction.md)
- [Code Examples](./documentation/example.md)
- [Conclusion](./documentation/conclusion.md)

---

# 🌍 Project Summary

AirBooking is a **responsive, mobile-first travel booking platform** providing:

- Flight search
- Hotel search
- Results rendering
- Booking flow
- My Trips section
- Admin panel ( Django )

Built using **industry-standard architecture**, it demonstrates capability in:

- Component reusability
- Clean code structure
- API consumption
- State management with React Context
- Third-party libraries (Swiper, Lucide Icons, Datepicker)
- Tailwind utility-first styling

This project serves as both a **portfolio showcase** and a **learning reference** for scalable React + Django projects.

---

# 🖼️ Screenshots

> Clean visual previews of the key pages

### 🏠 Home Page

<img width="1200" src="https://image2url.com/images/1763670620188-0dfb8857-6746-4565-a897-0bb1ef462066.png"/>

### ✈️ Flight Search

<img width="1200" src="https://image2url.com/images/1763670706950-3b33c308-e752-458e-8e42-187b820f4e1d.png"/>

### ✈️ Flight Result Box

<img width="1200" src="https://image2url.com/images/1763670787668-f33ead56-73cd-42a9-bdc6-f9919cab1bdf.png"/>

### 🏨 Hotel Search

<img width="1200" src="https://image2url.com/images/1763670839864-ab21f619-3c76-471f-b461-c67405200dd3.png"/>

### 🏨 Hotel Result Box

<img width="1200" src="https://image2url.com/images/1763670873948-240b03c6-0d58-4996-8da3-795d489515be.png"/>

### 📅 My Trips Page

<img width="1200" src="https://image2url.com/images/1763669740850-341e0490-7b86-4cb4-9020-88c440bf4e15.png"/>

<br>
# 🏗️ Architecture Diagram

```txt
React (Vite)
│
├── Components
├── Context (State)
├── Pages
└── Services (Axios API)
        │
        ▼
Django REST Framework
│
├── Models
├── Serializers
└── Endpoints
        │
        ▼
PostgreSQL / SQLite
```
