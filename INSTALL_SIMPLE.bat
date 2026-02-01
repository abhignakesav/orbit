@echo off
cls
echo ============================================================
echo ORBIT Platform - Simple Installation
echo ============================================================
echo.
echo This will install ORBIT with MongoDB Atlas (Cloud Database)
echo No local MongoDB installation needed!
echo.
pause
echo.

echo [Step 1/4] Checking Python...
python --version 2>nul
if %errorlevel% neq 0 (
    echo.
    echo ❌ ERROR: Python not found!
    echo Please install Python 3.9+ from https://www.python.org/downloads/
    echo.
    pause
    exit /b 1
)
echo ✓ Python found
echo.

echo [Step 2/4] Checking Node.js...
node --version 2>nul
if %errorlevel% neq 0 (
    echo.
    echo ❌ ERROR: Node.js not found!
    echo Please install Node.js 16+ from https://nodejs.org/
    echo.
    pause
    exit /b 1
)
echo ✓ Node.js found
echo.

echo [Step 3/4] Setting up Backend...
cd backend

echo   Creating virtual environment...
python -m venv venv

echo   Activating virtual environment...
call venv\Scripts\activate

echo   Installing Python packages (2-3 minutes)...
pip install -q -r requirements.txt

echo   Downloading spaCy language model...
python -m spacy download en_core_web_sm

echo   Running setup verification tests...
python run_tests.py

if %errorlevel% neq 0 (
    echo.
    echo ❌ Backend setup failed! Check errors above.
    cd ..
    pause
    exit /b 1
)

cd ..
echo ✓ Backend setup complete!
echo.

echo [Step 4/4] Setting up Frontend...
cd frontend

echo   Installing Node packages (2-3 minutes)...
call npm install --silent

if %errorlevel% neq 0 (
    echo.
    echo ❌ Frontend setup failed! Check errors above.
    cd ..
    pause
    exit /b 1
)

cd ..
echo ✓ Frontend setup complete!
echo.

cls
echo ============================================================
echo ✅ INSTALLATION SUCCESSFUL!
echo ============================================================
echo.
echo ORBIT Platform is ready to run!
echo.
echo 🚀 To start the application:
echo.
echo   Option 1 - Use batch files:
echo     1. Double-click START_BACKEND.bat
echo     2. Double-click START_FRONTEND.bat
echo.
echo   Option 2 - Manual:
echo     Terminal 1: cd backend ^& venv\Scripts\activate ^& uvicorn app.main:app --reload
echo     Terminal 2: cd frontend ^& npm start
echo.
echo 📱 Access the application:
echo     Frontend: http://localhost:3000
echo     Backend API: http://localhost:8000/docs
echo.
echo 📚 Documentation:
echo     - QUICK_START.md - Fast setup guide
echo     - README.md - Complete documentation
echo     - SETUP_GUIDE.md - Detailed troubleshooting
echo.
pause
