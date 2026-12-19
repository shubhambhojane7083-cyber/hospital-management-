# Hospital Appointment Booking System

A full-stack, production-ready hospital appointment booking website built with React, Node.js, Express, PostgreSQL, and Docker.

## 🚀 Features

- **Authentication & Authorization**: Email/password authentication with JWT tokens
- **Role-Based Access Control**: Patient, Doctor, and Admin roles
- **Appointment Scheduling**: Calendar-based availability and booking system
- **Email Notifications**: Appointment reminders and confirmations
- **Patient Portal**: View/manage appointments, medical notes, profile
- **Doctor Portal**: Manage availability, view appointments, patient notes
- **Admin Dashboard**: Analytics, user management, system monitoring
- **Doctor Search & Filter**: Find doctors by specialty, availability
- **Security**: Rate limiting, input validation, SQL injection prevention
- **Responsive Design**: Mobile-friendly interface with Tailwind CSS
- **Docker Support**: Full containerization for easy deployment

## 📋 Prerequisites

- Node.js 16+ and npm/yarn
- PostgreSQL 12+
- Docker & Docker Compose (for containerized deployment)
- Git

## 🛠 Installation

### 1. Clone the Repository

```bash
cd hospital-booking
```

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.sample .env
# Edit .env with your database and email credentials
npm run db:migrate
npm run db:seed
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
cp .env.sample .env
# Edit .env with your API URL
```

## 🏃 Running the Application

### Development Mode (Local)

```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm start
```

The application will be available at `http://localhost:3000`

### Production Mode (Docker)

```bash
docker-compose up --build
```

Access the application at `http://localhost:3000`

## 📖 API Documentation

API documentation is available at `/api/docs` when the backend is running.

### Base URL
- Development: `http://localhost:5000`
- Production: See your deployed URL

### Key Endpoints

**Authentication**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/refresh` - Refresh JWT token

**Appointments**
- `GET /api/appointments` - Get user's appointments
- `POST /api/appointments` - Create new appointment
- `PATCH /api/appointments/:id` - Reschedule appointment
- `DELETE /api/appointments/:id` - Cancel appointment

**Doctors**
- `GET /api/doctors` - List all doctors (with filters)
- `GET /api/doctors/:id` - Get doctor details
- `GET /api/doctors/:id/availability` - Get doctor's availability
- `PATCH /api/doctors/:id/availability` - Update doctor's availability

**Patients**
- `GET /api/patients/:id` - Get patient profile
- `PATCH /api/patients/:id` - Update patient profile
- `GET /api/patients/:id/medical-notes` - Get medical notes

**Admin**
- `GET /api/admin/analytics` - Get system analytics
- `GET /api/admin/users` - List all users
- `GET /api/admin/appointments` - View all appointments

## 🔐 Environment Variables

### Backend (.env)

```env
# Server
NODE_ENV=development
PORT=5000
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hospital_booking
DB_USER=postgres
DB_PASSWORD=postgres

# Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM=noreply@hospitalbooking.com

# JWT & Security
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env)

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=10000
```

## 🗄 Database Schema

See `database/schema.sql` for complete schema.

Key tables:
- `users` - All users (patients, doctors, admins)
- `patients` - Patient-specific data
- `doctors` - Doctor-specific data with specialties
- `appointments` - Appointment records
- `doctor_availability` - Doctor's availability slots
- `medical_notes` - Patient medical notes
- `audit_logs` - System audit trail

## 🧪 Testing

### Run Tests

```bash
# Backend unit tests
cd backend
npm run test

# Backend integration tests
npm run test:integration

# Frontend tests
cd ../frontend
npm test
```

### Test Coverage

```bash
npm run test:coverage
```

## 📦 Database Migrations

```bash
# Run pending migrations
npm run db:migrate

# Rollback last migration
npm run db:migrate:rollback

# Seed initial data
npm run db:seed

# Reset database (development only)
npm run db:reset
```

## 🐳 Docker Deployment

### Using Docker Compose

```bash
docker-compose up --build
```

The system includes:
- PostgreSQL database container
- Backend API container
- Frontend container
- Nginx reverse proxy

### Using Standalone Docker

**Backend:**
```bash
cd backend
docker build -t hospital-booking-api .
docker run -p 5000:5000 --env-file .env hospital-booking-api
```

**Frontend:**
```bash
cd frontend
docker build -t hospital-booking-web .
docker run -p 3000:3000 hospital-booking-web
```

## ☁️ Deployment Instructions

### Vercel (Frontend)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables
4. Deploy

### Heroku (Backend)

1. Install Heroku CLI
2. `heroku login`
3. `heroku create hospital-booking-api`
4. `heroku addons:create heroku-postgresql:hobby-dev`
5. `heroku config:set JWT_SECRET=xxx`
6. `git push heroku main`

### Railway.app (Full Stack)

1. Create new project
2. Add PostgreSQL service
3. Add backend service (connect to DB)
4. Add frontend service (set API URL)
5. Deploy

## 📚 Project Structure

```
hospital-booking/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── services/
│   │   ├── utils/
│   │   └── app.js
│   ├── tests/
│   ├── package.json
│   ├── Dockerfile
│   └── .env.sample
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── context/
│   │   ├── styles/
│   │   ├── utils/
│   │   └── App.js
│   ├── public/
│   ├── package.json
│   ├── Dockerfile
│   ├── tailwind.config.js
│   └── .env.sample
├── database/
│   ├── schema.sql
│   ├── migrations/
│   └── seeds/
├── docker-compose.yml
└── README.md
```

## 🔒 Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Rate limiting on API endpoints
- SQL injection prevention (parameterized queries)
- Input validation and sanitization
- CORS configuration
- Helmet.js for HTTP security headers
- Secure password reset flow
- Email verification for accounts

## 🐛 Troubleshooting

### Database Connection Error
- Ensure PostgreSQL is running
- Check DB credentials in .env
- Verify database exists: `createdb hospital_booking`

### Port Already in Use
- Backend: `npm run dev -- --port 5001`
- Frontend: `PORT=3001 npm start`

### Email Not Sending
- Check SMTP credentials
- Enable "Less secure app access" for Gmail
- Use app-specific password for Gmail

## 📝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 💬 Support

For support, email support@hospitalbooking.com or open an issue on GitHub.

## 🗺️ Roadmap

- [ ] Video consultation integration
- [ ] AI-powered doctor recommendations
- [ ] Insurance integration
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Advanced analytics and reporting

---

**Built with ❤️ using React, Node.js, and PostgreSQL**
#   h o s p i t a l - m a n a g e m e n t -  
 #   h o s p i t a l - m a n a g e m e n t -  
 