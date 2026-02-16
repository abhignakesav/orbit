@echo off
echo ====================================================
echo START BACKEND WITH SYSTEM PYTHON (TEMPORARY FIX)
echo ====================================================
echo.
echo This uses system Python to avoid path length issues.
echo.

cd /d "%~dp0backend"

echo Installing packages to system Python...
python -m pip install --upgrade pip
python -m pip install -r requirements.txt

echo.
echo Starting backend server...
python -m uvicorn app.main:app --reload --port 8000

pause
