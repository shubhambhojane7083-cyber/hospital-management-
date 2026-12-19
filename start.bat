@echo off
echo Hospital Booking System - Start Script
echo =====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in PATH
    echo Please install Node.js 16+ and try again
    pause
    exit /b 1
)

REM Check if backend dependencies are installed
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    npm install
    if %errorlevel% neq 0 (
        echo Error: Failed to install backend dependencies
        cd ..
        pause
        exit /b 1
    )
    cd ..
)

REM Check if frontend dependencies are installed
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    npm install
    if %errorlevel% neq 0 (
        echo Error: Failed to install frontend dependencies
        cd ..
        pause
        exit /b 1
    )
    cd ..
)

echo.
echo Starting Hospital Booking System...
echo.

REM Start backend server in a new window
start "Backend Server" cmd /k "cd backend && npm run dev"

REM Wait a few seconds for backend to start
timeout /t 5 /nobreak >nul

REM Start frontend server in a new window
start "Frontend Server" cmd /k "cd frontend && npm start"

echo.
echo Hospital Booking System started successfully!
echo.
echo Frontend URL: http://localhost:3000
echo Backend URL: http://localhost:5000
echo.
echo Demo Credentials:
echo Admin: admin@hospital.com / Admin@123
echo Patient: john.doe@email.com / Patient@123
echo Doctor: dr.sarah.johnson@hospital.com / Doctor@123
echo.
echo Press any key to close this window...
pause >nul