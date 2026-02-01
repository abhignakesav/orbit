@echo off
echo ========================================
echo ORBIT Platform - Automated Installation
echo ========================================
echo.

echo [1/5] Checking Python...
python --version
if %errorlevel% neq 0 (
    echo ERROR: Python not found! Please install Python 3.9+
    pause
    exit /b 1
)
echo ✓ Python found
echo.

echo [2/5] Checking Node.js...
node --version
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found! Please install Node.js 16+
    pause
    exit /b 1
)
echo ✓ Node.js found
echo.

echo [3/5] Setting up Backend...
cd backend

echo Creating virtual environment...
python -m venv venv

echo Activating virtual environment...
call venv\Scripts\activate

echo Installing Python dependencies (this may take 2-3 minutes)...
pip install -r requirements.txt

echo Downloading spaCy model...
python -m spacy download en_core_web_sm

echo Testing Gemini API...
python test_gemini.py

cd ..
echo ✓ Backend setup complete
echo.

echo [4/5] Setting up Frontend...
cd frontend

echo Installing Node dependencies (this may take 2-3 minutes)...
call npm install

cd ..
echo ✓ Frontend setup complete
echo.

echo [5/5] Installation Complete!
echo.
echo ========================================
echo ✓ ORBIT Platform is ready to run!
echo ========================================
echo.
echo To start the application:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   venv\Scripts\activate
echo   uvicorn app.main:app --reload
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm start
echo.
echo Make sure MongoDB is running first!
echo   net start MongoDB
echo.
pause
