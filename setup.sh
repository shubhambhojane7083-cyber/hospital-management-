#!/bin/bash

# Hospital Booking System - Development Startup Script

echo "🏥 Hospital Booking System - Development Environment"
echo "=================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo "✅ npm version: $(npm -v)"

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL 12 or higher."
    exit 1
fi

echo "✅ PostgreSQL installed"

# Create .env files if they don't exist
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating backend/.env from sample..."
    cp backend/.env.sample backend/.env
    echo "⚠️  Please edit backend/.env with your database credentials"
fi

if [ ! -f "frontend/.env" ]; then
    echo "📝 Creating frontend/.env from sample..."
    cp frontend/.env.sample frontend/.env
fi

# Install dependencies
echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

echo ""
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install
if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

cd ..

# Run database migrations
echo ""
echo "🗄️  Running database migrations..."
cd backend
npm run db:migrate
if [ $? -ne 0 ]; then
    echo "❌ Database migration failed"
    exit 1
fi

echo "🌱 Seeding database..."
npm run db:seed
if [ $? -ne 0 ]; then
    echo "❌ Database seeding failed"
    exit 1
fi

cd ..

echo ""
echo "✅ Setup completed successfully!"
echo ""
echo "🚀 To start development servers, run in separate terminals:"
echo ""
echo "   Terminal 1 (Backend):"
echo "   $ cd backend && npm run dev"
echo ""
echo "   Terminal 2 (Frontend):"
echo "   $ cd frontend && npm start"
echo ""
echo "📱 Frontend will be available at: http://localhost:3000"
echo "🔌 Backend will be available at: http://localhost:5000"
echo "📚 API docs will be at: http://localhost:5000/api/docs"
echo ""
echo "🔐 Demo Credentials:"
echo "   Admin: admin@hospital.com / Admin@123"
echo "   Patient: john.doe@email.com / Patient@123"
echo "   Doctor: dr.sarah.johnson@hospital.com / Doctor@123"
