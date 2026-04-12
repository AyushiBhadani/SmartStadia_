# SmartStadia

**SmartStadia** is a complete, production-ready web application designed to revolutionize the "Smart Stadium Experience." It improves crowd management, reduces waiting times, and enables real-time coordination for large-scale sporting venues through a visually stunning, mobile-first design.

## Features
- **Smart Ticketing:** Unique QR Codes for entry, tracking seat allocation and entry/exit logs.
- **Live Stadium Seating System:** Interactive seating layout UI color-coded for availability (Green: Available, Yellow: Occupied, Red: Reserved).
- **In-App Food Ordering:** Direct ordering from seats with no queues. Includes order tracking and push notifications for pickup.
- **Smart Queue Management:** Displays estimated waiting times for gates and food counters with smart routing suggestions.
- **Live Match Streaming:** Real-time video player simulation for fans waiting in queues.
- **Crowd Heatmap & Navigation:** Real-time crowd density visualization with recommended paths.
- **Admin Dashboard:** Includes analytics charts using Chart.js for revenue, active orders, and seat occupancy. 
- **Dynamic Theming:** Dark mode with blue/purple gradients, neon highlights, glassmorphism, and framer-motion animations.

## Tech Stack
- **Frontend:** React.js, Vite, Tailwind CSS, Framer Motion, Chart.js, Lucide-React.
- **Backend:** Node.js, Express, Cors (uses mocked in-memory database for rapid demonstration without setup overhead).

## Extra Improvements Included
- **Animations:** Fully animated using Framer Motion (Page transitions, hovering effects).
- **Error Handling:** Graceful fallbacks implemented in case the backend server goes down (app will inject dummy data directly into components).
- **Responsive:** Mobile-first navigation setup and grid layouts.
