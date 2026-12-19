# API Documentation

## Base URL

- Development: `http://localhost:5000`
- Production: `https://api.hospitalbooking.com`

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer {accessToken}
```

## Response Format

All responses are JSON:

```json
{
  "data": {},
  "error": null,
  "status": 200
}
```

Errors:

```json
{
  "error": "Error message"
}
```

## Endpoints

### Authentication

#### Register

**Endpoint:** `POST /api/auth/register`

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123",
  "confirmPassword": "SecurePass123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "patient"
}
```

**Response (201):**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "patient"
  },
  "accessToken": "jwt_token_here",
  "refreshToken": "jwt_token_here"
}
```

#### Login

**Endpoint:** `POST /api/auth/login`

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123"
}
```

**Response (200):**
```json
{
  "user": {
    "id": 1,
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "role": "patient"
  },
  "accessToken": "jwt_token_here",
  "refreshToken": "jwt_token_here"
}
```

#### Logout

**Endpoint:** `POST /api/auth/logout`

**Response (200):**
```json
{
  "message": "Logged out successfully"
}
```

### Appointments

#### Create Appointment

**Endpoint:** `POST /api/appointments`

**Authentication:** Required

**Request:**
```json
{
  "doctorId": 2,
  "appointmentDate": "2024-02-15",
  "appointmentTime": "10:00",
  "reason": "Regular checkup"
}
```

**Response (201):**
```json
{
  "appointment": {
    "id": 5,
    "doctorId": 2,
    "appointmentDate": "2024-02-15",
    "appointmentTime": "10:00",
    "reason": "Regular checkup",
    "status": "scheduled",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Get Appointments

**Endpoint:** `GET /api/appointments?status=scheduled&page=1&limit=10`

**Authentication:** Required

**Query Parameters:**
- `status`: scheduled, completed, cancelled
- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)

**Response (200):**
```json
{
  "appointments": [
    {
      "id": 5,
      "patientName": "John Doe",
      "doctorName": "Dr. Sarah Johnson",
      "appointmentDate": "2024-02-15",
      "appointmentTime": "10:00",
      "reason": "Regular checkup",
      "status": "scheduled",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "page": 1,
  "limit": 10
}
```

#### Reschedule Appointment

**Endpoint:** `PATCH /api/appointments/{id}`

**Authentication:** Required

**Request:**
```json
{
  "appointmentDate": "2024-02-20",
  "appointmentTime": "14:00"
}
```

**Response (200):**
```json
{
  "appointment": {
    "id": 5,
    "doctorId": 2,
    "appointmentDate": "2024-02-20",
    "appointmentTime": "14:00",
    "status": "scheduled",
    "updatedAt": "2024-01-15T11:00:00Z"
  }
}
```

#### Cancel Appointment

**Endpoint:** `DELETE /api/appointments/{id}`

**Authentication:** Required

**Response (200):**
```json
{
  "message": "Appointment cancelled successfully"
}
```

### Doctors

#### List Doctors

**Endpoint:** `GET /api/doctors?specialty=Cardiology&search=Sarah&page=1&limit=10`

**Query Parameters:**
- `specialty`: Filter by specialty
- `search`: Search by name or specialty
- `availabilityDate`: Filter by available date
- `page`: Page number
- `limit`: Items per page

**Response (200):**
```json
{
  "doctors": [
    {
      "id": 2,
      "name": "Dr. Sarah Johnson",
      "specialty": "Cardiology",
      "licenseNumber": "LIC-002-CA",
      "experienceYears": 15,
      "bio": "Specialist in heart and cardiovascular diseases"
    }
  ],
  "page": 1,
  "limit": 10,
  "total": 4
}
```

#### Get Doctor Details

**Endpoint:** `GET /api/doctors/{id}`

**Response (200):**
```json
{
  "id": 2,
  "name": "Dr. Sarah Johnson",
  "email": "dr.sarah.johnson@hospital.com",
  "specialty": "Cardiology",
  "licenseNumber": "LIC-002-CA",
  "experienceYears": 15,
  "bio": "Specialist in heart and cardiovascular diseases"
}
```

#### Get Doctor Availability

**Endpoint:** `GET /api/doctors/{id}/availability?date=2024-02-15`

**Query Parameters:**
- `date`: Optional - filter by specific date

**Response (200):**
```json
{
  "availability": [
    {
      "date": "2024-02-15",
      "slot": "09:00"
    },
    {
      "date": "2024-02-15",
      "slot": "10:00"
    }
  ]
}
```

#### Update Doctor Availability

**Endpoint:** `PUT /api/doctors/{id}/availability`

**Authentication:** Required (Doctor or Admin)

**Request:**
```json
{
  "slots": [
    {
      "date": "2024-02-15",
      "time": "09:00"
    },
    {
      "date": "2024-02-15",
      "time": "10:00"
    }
  ]
}
```

**Response (200):**
```json
{
  "message": "Availability updated successfully",
  "slotsAdded": 2
}
```

### Patients

#### Get Patient Profile

**Endpoint:** `GET /api/patients/{id}`

**Authentication:** Required

**Response (200):**
```json
{
  "id": 1,
  "email": "john.doe@email.com",
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1-555-0101",
  "dateOfBirth": "1990-05-15",
  "gender": "M",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "postalCode": "10001"
}
```

#### Update Patient Profile

**Endpoint:** `PATCH /api/patients/{id}`

**Authentication:** Required

**Request:**
```json
{
  "phoneNumber": "+1-555-0101",
  "dateOfBirth": "1990-05-15",
  "gender": "M",
  "address": "123 Main St",
  "city": "New York",
  "state": "NY",
  "postalCode": "10001"
}
```

**Response (200):**
```json
{
  "message": "Profile updated successfully"
}
```

#### Get Medical Notes

**Endpoint:** `GET /api/patients/{id}/medical-notes`

**Authentication:** Required

**Response (200):**
```json
{
  "notes": [
    {
      "id": 1,
      "doctorId": 2,
      "appointmentId": 5,
      "notes": "Patient is in good health. Continue current treatment.",
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### Add Medical Note

**Endpoint:** `POST /api/patients/{id}/medical-notes`

**Authentication:** Required (Doctor or Admin)

**Request:**
```json
{
  "patientId": 1,
  "appointmentId": 5,
  "notes": "Patient is in good health. Continue current treatment."
}
```

**Response (201):**
```json
{
  "note": {
    "id": 1,
    "patientId": 1,
    "doctorId": 2,
    "appointmentId": 5,
    "notes": "Patient is in good health. Continue current treatment.",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Admin

#### Get Analytics

**Endpoint:** `GET /api/admin/analytics`

**Authentication:** Required (Admin only)

**Response (200):**
```json
{
  "usersByRole": {
    "patient": 15,
    "doctor": 5,
    "admin": 2
  },
  "appointmentsByStatus": {
    "scheduled": 12,
    "completed": 45,
    "cancelled": 3
  },
  "appointmentsThisMonth": 8,
  "topDoctors": [
    {
      "id": 2,
      "name": "Dr. Sarah Johnson",
      "appointmentCount": 25
    }
  ]
}
```

#### Get All Users

**Endpoint:** `GET /api/admin/users?role=doctor&status=active&page=1&limit=10`

**Authentication:** Required (Admin only)

**Query Parameters:**
- `role`: patient, doctor, admin
- `status`: active, inactive
- `page`: Page number
- `limit`: Items per page

**Response (200):**
```json
{
  "users": [
    {
      "id": 2,
      "email": "dr.sarah.johnson@hospital.com",
      "name": "Dr. Sarah Johnson",
      "role": "doctor",
      "status": "active",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "page": 1,
  "limit": 10,
  "total": 5
}
```

#### Get All Appointments

**Endpoint:** `GET /api/admin/appointments?status=scheduled&startDate=2024-01-01&endDate=2024-01-31&page=1&limit=10`

**Authentication:** Required (Admin only)

**Query Parameters:**
- `status`: scheduled, completed, cancelled
- `startDate`: Start date (YYYY-MM-DD)
- `endDate`: End date (YYYY-MM-DD)
- `page`: Page number
- `limit`: Items per page

**Response (200):**
```json
{
  "appointments": [
    {
      "id": 5,
      "appointment_date": "2024-02-15",
      "appointment_time": "10:00",
      "status": "scheduled",
      "patient_name": "John Doe",
      "doctor_name": "Dr. Sarah Johnson"
    }
  ],
  "page": 1,
  "limit": 10
}
```

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid input or missing required fields"
}
```

### 401 Unauthorized
```json
{
  "error": "Invalid or expired token"
}
```

### 403 Forbidden
```json
{
  "error": "Insufficient permissions"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 409 Conflict
```json
{
  "error": "Selected slot is not available"
}
```

### 429 Too Many Requests
```json
{
  "error": "Too many requests, please try again later"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal server error"
}
```

## Rate Limiting

- General endpoints: 100 requests per 15 minutes
- Authentication endpoints: 5 requests per 15 minutes
- Headers returned:
  - `X-RateLimit-Limit`
  - `X-RateLimit-Remaining`
  - `X-RateLimit-Reset`

## Pagination

Paginated endpoints support:
- `page`: 1-based page number (default: 1)
- `limit`: 1-100 items per page (default: 10)

Response includes:
- `page`: Current page
- `limit`: Items per page
- `total`: Total items (if available)

## Testing the API

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123",
    "confirmPassword": "TestPass123",
    "firstName": "Test",
    "lastName": "User"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "TestPass123"
  }'

# Get doctors (with token)
curl -X GET http://localhost:5000/api/doctors \
  -H "Authorization: Bearer {accessToken}"
```

### Using Postman

1. Import the API documentation from `/api/docs`
2. Set collection-level variable: `{{baseUrl}}` = `http://localhost:5000`
3. Set `{{token}}` from login response for authenticated requests

## Swagger/OpenAPI

Interactive API documentation is available at:

`GET /api/docs`

Browse and test all endpoints in the browser.
