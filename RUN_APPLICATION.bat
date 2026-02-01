@echo off
echo ============================================================
echo ORBIT Platform - Application Launcher
echo ============================================================
echo.
echo Starting both Backend and Frontend servers...
echo.
echo Backend will run on: http://localhost:8000
echo Frontend will run on: http://localhost:3000
echo.
echo Press Ctrl+C in each window to stop the servers
echo.
pause

echo Starting Backend in new window...
start "ORBIT Backend" cmd /k "cd backend && venv\Scripts\activate && uvicorn app.main:app --reload"

timeout /t 3 /nobreak > nul

echo Starting Frontend in new window...
start "ORBIT Frontend" cmd /k "cd frontend && npm start"

echo.
echo ✅ Both servers are starting!
echo.
echo Wait for:
echo   - Backend: "Uvicorn running on http://0.0.0.0:8000"
echo   - Frontend: Browser will open automatically
echo.
echo Close this window or press any key...
pause > nul
