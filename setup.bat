@echo off
REM Hospital Booking System - Development Startup Script for Windows

echo.
echo 🏥 Hospital Booking System - Development Environment
echo ==================================================

REM Check if Node.js is installed
node -v >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 16 or higher.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set node_version=%%i
echo ✅ Node.js version: %node_version%

for /f "tokens=*" %%i in ('npm -v') do set npm_version=%%i
echo ✅ npm version: %npm_version%

REM Create .env files if they don't exist
if not exist "backend\.env" (
    echo 📝 Creating backend\.env from sample...
    copy backend\.env.sample backend\.env
    echo ⚠️  Please edit backend\.env with your database credentials
)

if not exist "frontend\.env" (
    echo 📝 Creating frontend\.env from sample...
    copy frontend\.env.sample frontend\.env
)

REM Install dependencies
echo.
echo 📦 Installing backend dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ❌ Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo 📦 Installing frontend dependencies...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo ❌ Failed to install frontend dependencies
    pause
    exit /b 1
)

cd ..

REM Run database migrations
echo.
echo 🗄️  Running database migrations...
cd backend
call npm run db:migrate
if errorlevel 1 (
    echo ❌ Database migration failed
    pause
    exit /b 1
)

echo 🌱 Seeding database...
call npm run db:seed
if errorlevel 1 (
    echo ❌ Database seeding failed
    pause
    exit /b 1
)

cd ..

echo.
echo ✅ Setup completed successfully!
echo.
echo 🚀 To start development servers, run in separate terminals:
echo.
echo    Terminal 1 (Backend):
echo    cd backend && npm run dev
echo.
echo    Terminal 2 (Frontend):
echo    cd frontend && npm start
echo.
echo 📱 Frontend will be available at: http://localhost:3000
echo 🔌 Backend will be available at: http://localhost:5000
echo 📚 API docs will be at: http://localhost:5000/api/docs
echo.
echo 🔐 Demo Credentials:
echo    Admin: admin@hospital.com / Admin@123
echo    Patient: john.doe@email.com / Patient@123
echo    Doctor: dr.sarah.johnson@hospital.com / Doctor@123
echo.
pause
