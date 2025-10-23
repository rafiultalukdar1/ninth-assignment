# Assignment 09
# GreenNest – Indoor Plant Care & Store

## Overview
GreenNest is a modern single-page web application (SPA) designed for plant enthusiasts who want to beautify their homes with lush indoor plants. Users can explore plants, learn care tips, and book expert consultations — all within a fresh, nature-inspired UI.

## Project Goals
- Develop a responsive and elegant indoor plant care platform.  
- Implement Firebase Authentication (Signup, Login, Google Sign-In, Forgot Password).  
- Fetch plant data from local JSON for dynamic product listings.  
- Protect sensitive routes (Plant Details, My Profile).  
- Maintain smooth SPA navigation with React Router.

## Core Features
### Layout
- Fixed Navbar & Footer across all routes.  
- Dynamic user state display (avatar & logout for logged-in users).  
- Minimal and calming green theme inspired by nature.

### Plant Data
- Stored in `plants.json` with at least 6 objects.  
- Fields include: plantId, plantName, category, price, rating, description, image, availableStock, careLevel, providerName.

### Home Page Sections
- Hero Slider built with Swiper.js for a smooth plant showcase.  
- Top Rated Plants dynamically rendered from JSON.  
- Care Tips Section with simple and informative guide.  
- Meet Our Experts highlighting plant care professionals.  
- Extra Section: “Plant of the Week” for creative engagement.

### Plant Details Page
- Accessible only to logged-in users.  
- Displays detailed plant info and a “Book Consultation” form.  
- On form submit → success toast notification and form reset.

### Authentication
- Signup Page includes Name, Email, Photo URL, and Password fields.  
- Password validation: at least 6 characters, one uppercase, one lowercase.  
- Google Sign-In option via Firebase.  
- Login Page includes Email, Password, and Forgot Password link.  
- Redirects user to intended route after login.  
- Toast notifications for errors and success.  
- Forgot Password sends password reset email using Firebase.  
- Profile Page displays user info and allows updateProfile() for name and photo.

## Technologies Used
- React.js  
- React Router  
- Tailwind CSS, DaisyUI  
- Swiper  
- React Icons  
- Firebase  
- React Toastify  
- Vite with Tailwind integration

## Authentication Flow
- Email & Password Authentication  
- Google Sign-In  
- Forgot Password with email reset  
- Live profile update using updateProfile()  
- Redirect back to protected route after login

## Additional Highlights
- Fully responsive layout for all devices.  
- Custom “Plant of the Week” section adds creativity.  
- No reload navigation ensuring full SPA experience.  
- Built with modern React hooks and context API.
