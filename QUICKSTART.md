# Quick Start Guide

## ⚡ 5-Minute Setup (Using Docker)

### Prerequisites
- Docker and Docker Compose installed
- Git

### Steps

```bash
# 1. Clone and enter directory
git clone <your-repo-url>
cd hospital-booking

# 2. Copy environment file
cp .env.example .env

# 3. Start all services
docker-compose up --build

# Wait for initialization (2-3 minutes)
```

Access the app:
- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000
- **API Docs:** http://localhost:5000/api/docs

Demo credentials (pre-loaded):
- **Admin:** admin@hospital.com / Admin@123
- **Patient:** john.doe@email.com / Patient@123
- **Doctor:** dr.sarah.johnson@hospital.com / Doctor@123

---

## 🛠️ Local Development Setup (Linux/Mac)

### Prerequisites
- Node.js 16+ and npm
- PostgreSQL 12+
- Git

### Quick Setup

```bash
# Run setup script
bash setup.sh

# In Terminal 1: Start backend
cd backend
npm run dev

# In Terminal 2: Start frontend
cd frontend
npm start
```

Application will be ready at http://localhost:3000

### Manual Setup

```bash
# Backend
cd backend
npm install
cp .env.sample .env
# Edit .env with your database credentials
npm run db:migrate
npm run db:seed
npm run dev

# Frontend (new terminal)
cd frontend
npm install
cp .env.sample .env
npm start
```

---

## 🪟 Windows Setup

### Quick Setup

```cmd
# Run setup script
setup.bat

# In Command Prompt 1: Start backend
cd backend && npm run dev

# In Command Prompt 2: Start frontend
cd frontend && npm start
```

---

## 📱 Exploring the Application

### For Patients
1. Login as john.doe@email.com / Patient@123
2. Go to "Find Doctors" tab
3. Search or filter doctors by specialty
4. Click "Book Appointment" on a doctor
5. Select date and available time
6. Confirm booking
7. View your appointments in "My Appointments"

### For Doctors
1. Login as dr.sarah.johnson@hospital.com / Doctor@123
2. Go to "Appointments" to see booked slots
3. Go to "Manage Availability" to set availability
4. Add available dates and times

### For Admins
1. Login as admin@hospital.com / Admin@123
2. Go to "Admin Dashboard"
3. View analytics, all users, and appointments
4. Monitor system statistics

---

## 🐳 Docker Commands

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend

# Rebuild images
docker-compose up --build

# Access database shell
docker-compose exec postgres psql -U postgres -d hospital_booking

# Reset database (careful!)
docker-compose exec backend npm run db:reset
```

---

## 🧪 Testing

```bash
# Backend tests
cd backend && npm test

# Frontend tests
cd frontend && npm test

# Test coverage
cd backend && npm run test:coverage
```

---

## 🚀 Deployment

### Docker Compose (Production)

```bash
# Build
docker-compose -f docker-compose.yml build

# Deploy
docker-compose up -d

# View logs
docker-compose logs -f
```

### Heroku Backend

```bash
heroku login
heroku create hospital-api
heroku addons:create heroku-postgresql:hobby-dev
heroku config:set JWT_SECRET=your-secret-key
git push heroku main
heroku run "npm run db:migrate && npm run db:seed"
```

### Vercel Frontend

```bash
npm i -g vercel
vercel --prod
# Set environment variable: REACT_APP_API_URL=your-backend-url
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

---

## 📚 Documentation

- **[README.md](README.md)** - Full project overview and features
- **[API.md](API.md)** - Complete API reference
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deployment to various platforms
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - Development guidelines
- **[CHANGELOG.md](CHANGELOG.md)** - Release history

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Backend (port 5000)
npm run dev -- --port 5001

# Frontend (port 3000)
PORT=3001 npm start
```

### Database Connection Error

```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Check credentials in .env
# Verify database exists
createdb hospital_booking
```

### Docker Issues

```bash
# Clean up everything
docker-compose down -v
docker system prune -a

# Rebuild from scratch
docker-compose up --build --force-recreate
```

### Email Not Sending

1. Check SMTP credentials in `.env`
2. For Gmail: Use app-specific password
3. Enable "Less secure app access" (if not using app password)
4. Check email logs: `docker-compose logs -f backend | grep -i email`

---

## 📞 Support

- Check [GitHub Issues](https://github.com/yourusername/hospital-booking/issues)
- Review [API Documentation](http://localhost:5000/api/docs)
- Read [DEPLOYMENT.md](DEPLOYMENT.md) for setup issues
- Contact: support@hospitalbooking.com

---

## 🎯 Next Steps

1. **Customize:** Update logo, colors, text in the code
2. **Email Setup:** Configure SMTP in `.env`
3. **Security:** Change JWT_SECRET in production
4. **Database:** Update schema in `database/schema.sql` if needed
5. **Testing:** Add more tests before production
6. **Deployment:** Choose platform from [DEPLOYMENT.md](DEPLOYMENT.md)

Happy coding! 🚀
