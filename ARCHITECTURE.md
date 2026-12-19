# Project Structure Documentation

```
hospital-booking/
│
├── 📄 README.md                      # Main documentation
├── 📄 QUICKSTART.md                  # 5-minute setup guide
├── 📄 API.md                         # API documentation
├── 📄 DEPLOYMENT.md                  # Deployment guide
├── 📄 CONTRIBUTING.md                # Contributing guidelines
├── 📄 CHANGELOG.md                   # Version history
├── 📄 LICENSE                        # MIT License
├── 📄 package.json                   # Root package.json
├── 📄 .gitignore                     # Git ignore rules
├── 📄 .env.example                   # Environment variables template
├── 📄 .eslintrc.js                   # ESLint configuration
├── 📄 setup.sh                       # Linux/Mac setup script
├── 📄 setup.bat                      # Windows setup script
├── 📄 docker-compose.yml             # Docker orchestration
│
├── 📁 backend/                       # Backend API
│   ├── 📄 package.json               # Dependencies
│   ├── 📄 .env.sample                # Backend env template
│   ├── 📄 Dockerfile                 # Docker image
│   ├── 📄 jest.config.js             # Test configuration
│   ├── 📄 .eslintrc.js               # Linting rules
│   │
│   ├── 📁 src/
│   │   ├── 📄 app.js                 # Express app & routes setup
│   │   ├── 📄 server.js              # Server entry point
│   │   │
│   │   ├── 📁 controllers/           # Request handlers
│   │   │   ├── 📄 authController.js
│   │   │   ├── 📄 appointmentController.js
│   │   │   ├── 📄 doctorController.js
│   │   │   ├── 📄 patientController.js
│   │   │   └── 📄 adminController.js
│   │   │
│   │   ├── 📁 routes/                # Route definitions
│   │   │   ├── 📄 authRoutes.js
│   │   │   ├── 📄 appointmentRoutes.js
│   │   │   ├── 📄 doctorRoutes.js
│   │   │   ├── 📄 patientRoutes.js
│   │   │   └── 📄 adminRoutes.js
│   │   │
│   │   ├── 📁 middleware/            # Custom middleware
│   │   │   ├── 📄 auth.js            # JWT authentication
│   │   │   └── 📄 errorHandler.js    # Error handling
│   │   │
│   │   ├── 📁 models/                # Data models (for future use)
│   │   │
│   │   ├── 📁 services/              # Business logic (for future use)
│   │   │
│   │   └── 📁 utils/                 # Utility functions
│   │       ├── 📄 db.js              # Database connection
│   │       ├── 📄 jwt.js             # JWT utilities
│   │       ├── 📄 logger.js          # Logging
│   │       ├── 📄 email.js           # Email service
│   │       └── 📄 validators.js      # Input validation
│   │
│   ├── 📁 tests/
│   │   ├── 📁 unit/
│   │   │   └── 📄 validators.test.js
│   │   └── 📁 integration/
│   │       └── 📄 auth.integration.test.js
│   │
│   └── 📁 scripts/                   # Database management
│       ├── 📄 migrate.js             # Run migrations
│       ├── 📄 seed.js                # Seed data
│       └── 📄 reset.js               # Reset database
│
├── 📁 frontend/                      # React frontend
│   ├── 📄 package.json               # Dependencies
│   ├── 📄 .env.sample                # Frontend env template
│   ├── 📄 Dockerfile                 # Docker image
│   ├── 📄 nginx.conf                 # Nginx config
│   ├── 📄 tailwind.config.js         # Tailwind configuration
│   ├── 📄 postcss.config.js          # PostCSS config
│   │
│   ├── 📁 public/
│   │   └── 📄 index.html             # HTML template
│   │
│   └── 📁 src/
│       ├── 📄 App.js                 # Main component
│       ├── 📄 index.js               # Entry point
│       │
│       ├── 📁 components/            # Reusable components
│       │   ├── 📄 Navbar.jsx         # Navigation bar
│       │   └── 📄 ProtectedRoute.jsx # Route protection
│       │
│       ├── 📁 pages/                 # Page components
│       │   ├── 📄 Home.jsx           # Homepage
│       │   ├── 📄 Login.jsx          # Login page
│       │   ├── 📄 Register.jsx       # Registration page
│       │   ├── 📄 SearchDoctors.jsx  # Doctor search & booking
│       │   ├── 📄 Appointments.jsx   # Appointment management
│       │   └── 📄 AdminDashboard.jsx # Admin panel
│       │
│       ├── 📁 context/               # Global state
│       │   └── 📄 authContext.js     # Authentication state
│       │
│       ├── 📁 hooks/                 # Custom hooks (expandable)
│       │
│       ├── 📁 utils/                 # Utility functions
│       │   └── 📄 api.js             # Axios instance
│       │
│       └── 📁 styles/                # Stylesheets
│           └── 📄 index.css          # Global styles
│
├── 📁 database/                      # Database files
│   ├── 📄 schema.sql                 # Database schema
│   ├── 📄 seeds.sql                  # Seed data
│   └── 📁 migrations/                # Migration files (future)
│
└── 📁 docs/                          # Additional documentation
    ├── 📄 ARCHITECTURE.md            # System architecture
    ├── 📄 DATABASE.md                # Database design
    └── 📄 SECURITY.md                # Security considerations
```

## File Descriptions

### Root Files

- **package.json** - Root package manager, scripts for running dev/tests
- **docker-compose.yml** - Orchestrates PostgreSQL, backend, frontend containers
- **setup.sh/setup.bat** - Automated setup scripts for Linux/Mac/Windows
- **.env.example** - Template for all environment variables

### Backend Files

#### Controllers
- **authController.js** - Registration, login, logout
- **appointmentController.js** - CRUD operations for appointments
- **doctorController.js** - Doctor profile & availability management
- **patientController.js** - Patient profile & medical notes
- **adminController.js** - Analytics & system administration

#### Utilities
- **db.js** - PostgreSQL connection pool
- **jwt.js** - Token generation and verification
- **email.js** - Email service for notifications
- **validators.js** - Input validation and sanitization
- **logger.js** - Logging with Winston

### Frontend Files

#### Pages
- **Home.jsx** - Landing page with quick access links
- **Login.jsx** - User authentication
- **Register.jsx** - User account creation
- **SearchDoctors.jsx** - Find doctors and book appointments
- **Appointments.jsx** - View and manage appointments
- **AdminDashboard.jsx** - System analytics and management

#### Context
- **authContext.js** - Zustand store for authentication state

### Database Files

- **schema.sql** - Complete PostgreSQL database schema with indexes
- **seeds.sql** - Sample data: admin, doctors, patients, availability

## Key Features by File

### Authentication
- `backend/src/middleware/auth.js` - JWT verification
- `backend/src/controllers/authController.js` - Register/login logic
- `frontend/src/context/authContext.js` - Client-side auth state

### Appointments
- `backend/src/controllers/appointmentController.js` - Business logic
- `database/schema.sql` - `appointments` table
- `frontend/src/pages/SearchDoctors.jsx` - Booking interface
- `frontend/src/pages/Appointments.jsx` - Management interface

### Doctor Management
- `backend/src/controllers/doctorController.js` - Doctor operations
- `database/schema.sql` - `doctors` and `doctor_availability` tables
- `backend/src/utils/email.js` - Appointment notifications

### Admin Features
- `backend/src/controllers/adminController.js` - Analytics
- `frontend/src/pages/AdminDashboard.jsx` - Admin UI

## Technology Stack

### Backend
- **Runtime:** Node.js 18
- **Framework:** Express.js 4
- **Database:** PostgreSQL 15
- **Auth:** JWT (jsonwebtoken)
- **Validation:** validator.js
- **Logging:** Winston
- **Testing:** Jest, Supertest
- **Security:** bcryptjs, helmet, express-rate-limit
- **API Docs:** Swagger/OpenAPI

### Frontend
- **Framework:** React 18
- **Styling:** Tailwind CSS
- **Routing:** React Router v6
- **State:** Zustand
- **HTTP:** Axios
- **Notifications:** React Hot Toast
- **Date:** date-fns

### Deployment
- **Containerization:** Docker
- **Orchestration:** Docker Compose
- **Platforms:** Heroku, Vercel, AWS, DigitalOcean, GCP, Railway

## Development Workflow

1. Make changes to source files
2. Run tests: `npm test`
3. Check linting: `npm run lint`
4. Commit with conventional commits
5. Create pull request
6. Merge after review

## Scaling Considerations

### Backend Scaling
- Multiple instances behind load balancer
- Database connection pooling
- Redis caching layer
- Read replicas for database

### Frontend Scaling
- CDN for static assets
- Code splitting and lazy loading
- Service workers for offline support
- Image optimization

## Security Considerations

All files in `backend/src/middleware/` and `utils/` implement security best practices including input validation, SQL injection prevention, CORS configuration, and rate limiting.

See `SECURITY.md` (future) for detailed security architecture.
