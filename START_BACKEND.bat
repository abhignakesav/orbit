@echo off
echo Starting ORBIT Backend...
cd backend
call venv\Scripts\activate
uvicorn app.main:app --reload
