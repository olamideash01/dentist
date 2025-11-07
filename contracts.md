# API Contracts for Sunverg Smiles Dental Care

## Overview
This document defines the API contracts between frontend and backend for the dental clinic appointment and contact system.

## Mock Data to Remove
- `/app/frontend/src/mockData.js` - `saveBooking()` and `getBookings()` functions
- localStorage usage in BookingForm.jsx and Contact.jsx

## Database Models

### 1. Appointment Model
```python
{
  "_id": ObjectId,
  "name": string (required),
  "phone": string (required),
  "email": string (optional),
  "service": string (required),
  "date": string (required, format: "Month DD, YYYY"),
  "time": string (required),
  "message": string (optional),
  "status": string (default: "pending", options: "pending", "confirmed", "cancelled"),
  "createdAt": datetime,
  "updatedAt": datetime
}
```

### 2. Contact Message Model
```python
{
  "_id": ObjectId,
  "name": string (required),
  "phone": string (required),
  "message": string (required),
  "status": string (default: "unread", options: "unread", "read"),
  "createdAt": datetime
}
```

## API Endpoints

### Appointments

#### POST /api/appointments
Create a new appointment booking
- **Request Body:**
```json
{
  "name": "John Doe",
  "phone": "+234 123 456 7890",
  "email": "john@example.com",
  "service": "Teeth Cleaning & Checkups",
  "date": "January 15, 2025",
  "time": "10:00 AM",
  "message": "First time visit"
}
```
- **Response (201):**
```json
{
  "success": true,
  "message": "Appointment booked successfully",
  "appointment": {
    "id": "...",
    "name": "...",
    ...
  }
}
```

#### GET /api/appointments
Get all appointments (for admin)
- **Response (200):**
```json
{
  "success": true,
  "count": 10,
  "appointments": [...]
}
```

#### GET /api/appointments/{id}
Get specific appointment
- **Response (200):**
```json
{
  "success": true,
  "appointment": {...}
}
```

#### PATCH /api/appointments/{id}
Update appointment status
- **Request Body:**
```json
{
  "status": "confirmed"
}
```
- **Response (200):**
```json
{
  "success": true,
  "message": "Appointment updated",
  "appointment": {...}
}
```

### Contact Messages

#### POST /api/contacts
Submit a contact message
- **Request Body:**
```json
{
  "name": "Jane Smith",
  "phone": "+234 987 654 3210",
  "message": "I have a question about teeth whitening"
}
```
- **Response (201):**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "contact": {
    "id": "...",
    ...
  }
}
```

#### GET /api/contacts
Get all contact messages (for admin)
- **Response (200):**
```json
{
  "success": true,
  "count": 5,
  "contacts": [...]
}
```

## Frontend Integration Changes

### BookingForm.jsx
- Replace `saveBooking(formData)` with API call to `POST /api/appointments`
- Remove import of `saveBooking` from mockData.js
- Add axios call with error handling

### Contact.jsx
- Replace localStorage save with API call to `POST /api/contacts`
- Add axios call with error handling

### mockData.js
- Keep: `clinicInfo`, `services`, `testimonials`, `teamMembers`, `appointmentTimeSlots`
- Remove: `saveBooking()`, `getBookings()` functions

## Error Handling
All endpoints should return appropriate error responses:
```json
{
  "success": false,
  "error": "Error message description"
}
```

## Future Enhancements (Optional)
- Email notifications on appointment booking
- SMS confirmations
- Admin dashboard for managing appointments
- Calendar integration
