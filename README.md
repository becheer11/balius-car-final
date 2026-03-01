# BALIUS Car Garage

A modern Full-Stack Car Garage Management System built with PHP (Backend) and React (Frontend).

## Features
- **Appointment Booking**: Real-time scheduling with service-specific blocking logic.
- **Service Categories**: Fast Service, Diagnostics, engine Replacement, and Reclamations.
- **Smart Blocking**: 2-hour slots for minor services and 3-day windows for major ones.
- **Cloudinary Integration**: Optimized image handling via Cloudinary.
- **Admin Dashboard**: Comprehensive management of appointments, calendar, and settings.
- **Modern UI**: Built with Tailwind CSS v4 and Lucide icons.

## Tech Stack
- **Backend**: PHP (Custom Router, PDO, JWT Auth)
- **Frontend**: React, Vite, Tailwind CSS v4, Axios
- **Storage**: Cloudinary, MySQL

## Setup
1. Clone the repository.
2. Configure `.env` files for both frontend and backend.
3. Import `database/schema.sql` into your MySQL database.
4. Run the PHP server: `php -S localhost:8000 -t backend`
5. Run the Vite dev server: `cd frontend && npm run dev`
