@echo off
REM Quick Start Script for Event Booking System
REM Run this from the Event folder

echo.
echo ========================================
echo  Event Booking System - Quick Start
echo ========================================
echo.

REM Check if backend node_modules exist
if not exist "backend\node_modules" (
    echo [1/5] Installing backend dependencies...
    cd backend
    call npm install
    cd ..
) else (
    echo [1/5] Backend dependencies already installed ✓
)

REM Check if frontend node_modules exist
if not exist "frontend\node_modules" (
    echo [2/5] Installing frontend dependencies...
    cd frontend
    call npm install
    cd ..
) else (
    echo [2/5] Frontend dependencies already installed ✓
)

echo.
echo [3/5] Starting Backend Server...
echo Opening new window: Backend will run on http://localhost:5000
start cmd /k "cd backend && npm start"

echo.
echo [4/5] Waiting 3 seconds for backend to start...
timeout /t 3 /nobreak

echo.
echo [5/5] Starting Frontend Server...
echo Opening new window: Frontend will run on http://localhost:3000
start cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo ✅ STARTUP COMPLETE!
echo ========================================
echo.
echo Your application is starting in 2 windows:
echo   - Backend: http://localhost:5000/api
echo   - Frontend: http://localhost:3000
echo.
echo ⚠️  IMPORTANT NOTES:
echo 1. Make sure MySQL is RUNNING before using the app
echo 2. First time? Run this in backend folder:
echo    npm run seed
echo 3. Test login: admin@eventhub.com / Admin@123456
echo.
echo 📖 For detailed setup: Read QUICK_START_GUIDE.md
echo.
pause
