# Deployment Guide

## Overview

This guide covers deploying the Hospital Appointment Booking system to various platforms.

## Local Development

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- Git

### Setup

```bash
# Backend
cd backend
npm install
cp .env.sample .env
# Edit .env with your settings
npm run db:migrate
npm run db:seed
npm run dev

# Frontend (new terminal)
cd frontend
npm install
cp .env.sample .env
npm start
```

Access the app at `http://localhost:3000`

## Docker Deployment

### Using Docker Compose (Recommended)

```bash
# Build and start all services
docker-compose up --build

# Stop services
docker-compose down

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Manual Docker Build

**Backend:**
```bash
cd backend
docker build -t hospital-api:latest .
docker run -p 5000:5000 \
  -e DB_HOST=postgres \
  -e DB_USER=postgres \
  -e DB_PASSWORD=postgres \
  hospital-api:latest
```

**Frontend:**
```bash
cd frontend
docker build -t hospital-web:latest .
docker run -p 3000:80 hospital-web:latest
```

## Heroku Deployment (Backend)

### Prerequisites
- Heroku CLI installed
- GitHub account

### Steps

1. **Create Heroku app:**
```bash
heroku login
heroku create hospital-booking-api
```

2. **Add PostgreSQL addon:**
```bash
heroku addons:create heroku-postgresql:hobby-dev -a hospital-booking-api
```

3. **Set environment variables:**
```bash
heroku config:set JWT_SECRET=your-secret-key -a hospital-booking-api
heroku config:set NODE_ENV=production -a hospital-booking-api
heroku config:set CORS_ORIGIN=https://your-frontend-url -a hospital-booking-api
```

4. **Deploy:**
```bash
git push heroku main
```

5. **Run migrations:**
```bash
heroku run "npm run db:migrate && npm run db:seed" -a hospital-booking-api
```

6. **View logs:**
```bash
heroku logs --tail -a hospital-booking-api
```

## Vercel Deployment (Frontend)

### Prerequisites
- Vercel account
- GitHub repository

### Steps

1. **Connect GitHub to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Choose "frontend" as root directory

2. **Set environment variables:**
   - Go to Project Settings → Environment Variables
   - Add `REACT_APP_API_URL` pointing to your backend URL

3. **Deploy:**
   - Vercel automatically deploys on push to main

## Railway.app Deployment (Full Stack)

### Steps

1. **Create new project on railway.app**

2. **Add PostgreSQL plugin:**
   - Click "Add Service"
   - Select PostgreSQL
   - Note the connection details

3. **Add Backend service:**
   - New Service → GitHub Repo
   - Select backend folder
   - Set environment variables
   - Deploy

4. **Add Frontend service:**
   - New Service → GitHub Repo
   - Select frontend folder
   - Set `REACT_APP_API_URL` to backend URL
   - Deploy

## AWS Deployment

### EC2 + RDS

1. **Launch EC2 instance:**
   - Ubuntu 20.04 LTS
   - Open ports: 22, 80, 443, 5000, 3000

2. **Install dependencies:**
```bash
sudo apt update
sudo apt install -y nodejs npm postgresql-client-12
```

3. **Create RDS PostgreSQL instance:**
   - Use default settings
   - Note endpoint and credentials

4. **Deploy backend:**
```bash
git clone <repo>
cd backend
npm install
cp .env.sample .env
# Edit .env with RDS details
npm run db:migrate
npm start
```

5. **Deploy frontend (using Nginx):**
```bash
cd frontend
npm run build
sudo cp -r build /var/www/hospital-web
sudo nano /etc/nginx/sites-available/default
# Configure reverse proxy
sudo systemctl restart nginx
```

### Using AWS Elastic Beanstalk

```bash
# Install EB CLI
pip install awsebcli

# Initialize
eb init -p "Node.js 16 running on 64bit Amazon Linux 2" hospital-api

# Create environment
eb create hospital-api-env

# Deploy
eb deploy

# Set environment variables
eb setenv DB_HOST=your-rds-endpoint JWT_SECRET=xxx
```

## DigitalOcean Deployment

### App Platform

1. Go to DigitalOcean → App Platform → Create App
2. Connect GitHub repository
3. Configure services:
   - **Backend:** Node.js, port 5000
   - **Database:** Managed PostgreSQL
   - **Frontend:** Static Site

4. Set environment variables for each service

5. Deploy

## Google Cloud Platform

### Cloud Run (Serverless)

```bash
# Backend
cd backend
gcloud builds submit --tag gcr.io/PROJECT-ID/hospital-api
gcloud run deploy hospital-api \
  --image gcr.io/PROJECT-ID/hospital-api \
  --platform managed \
  --memory 512Mi \
  --region us-central1

# Frontend (Cloud Storage + CDN)
cd frontend
npm run build
gsutil -m cp -r build/* gs://hospital-booking-web/
```

## Scaling Considerations

### Backend
- Use load balancer (nginx/HAProxy)
- Deploy multiple instances
- Use connection pooling for database
- Implement caching (Redis)

### Database
- Enable automated backups
- Use read replicas for scaling reads
- Monitor query performance

### Frontend
- Use CDN (CloudFlare, CloudFront)
- Enable gzip compression
- Optimize images and code splitting

## Monitoring & Logging

### Backend Logs
```bash
# With PM2
pm2 logs hospital-api

# With Docker
docker logs -f hospital-booking-api

# Heroku
heroku logs --tail
```

### Database Monitoring
- Monitor connections and query performance
- Set up alerts for high CPU/memory
- Regular VACUUM and ANALYZE

## Backup Strategy

### Database
```bash
# Backup
pg_dump hospital_booking > backup.sql

# Restore
psql hospital_booking < backup.sql
```

### Automated Backups
- Enable automated backups on managed databases
- Store backups in cloud storage
- Test restore procedures regularly

## SSL/TLS Certificates

### Let's Encrypt (Free)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
```

### AWS Certificate Manager
- Request certificate
- Validate domain
- Attach to load balancer/CloudFront

## Health Checks

Add health check endpoint to enable monitoring:

```bash
# Health check endpoint
GET /health

Response:
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## Troubleshooting

### Database Connection Errors
- Check credentials
- Verify firewall rules
- Test connection: `psql -h <host> -U <user> -d <database>`

### Port Already in Use
```bash
# Find process
lsof -i :5000

# Kill process
kill -9 <PID>
```

### Build Failures
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Memory Issues
- Increase instance size
- Optimize code/dependencies
- Enable swap memory

## Support

For issues or questions:
- Check logs first
- Review GitHub Issues
- Contact: support@hospitalbooking.com
