# ORBIT - Complete Setup Guide

Follow these steps to set up the complete ORBIT platform from scratch.

## Step 1: Install Prerequisites

### 1.1 Python (3.9 or higher)
Download and install from: https://www.python.org/downloads/

Verify installation:
```bash
python --version
```

### 1.2 Node.js (16 or higher)
Download and install from: https://nodejs.org/

Verify installation:
```bash
node --version
npm --version
```

### 1.3 MongoDB
Download and install from: https://www.mongodb.com/try/download/community

**Windows**: Use MongoDB Community Server installer
**Linux**: Follow MongoDB installation guide for your distro
**Mac**: Use Homebrew: `brew install mongodb-community`

Start MongoDB service:
```bash
# Windows
net start MongoDB

# Linux
sudo systemctl start mongod

# Mac
brew services start mongodb-community
```

Verify MongoDB is running:
```bash
mongosh
```

### 1.4 Get Google Gemini API Key
1. Go to: https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the generated key

## Step 2: Backend Setup

### 2.1 Navigate to Backend
```bash
cd C:\Users\BALU\OneDrive\Desktop\resume\orbit-platform\backend
```

### 2.2 Create Virtual Environment
```bash
python -m venv venv
```

### 2.3 Activate Virtual Environment

**Windows**:
```bash
venv\Scripts\activate
```

**Linux/Mac**:
```bash
source venv/bin/activate
```

You should see `(venv)` in your terminal.

### 2.4 Install Python Dependencies
```bash
pip install -r requirements.txt
```

This will install all required packages. It may take a few minutes.

### 2.5 Download spaCy Language Model
```bash
python -m spacy download en_core_web_sm
```

### 2.6 Configure Environment Variables
```bash
# Copy the example file
cp .env.example .env

# Edit .env file and add your Gemini API key
```

Open `.env` file and update:
```env
GEMINI_API_KEY=your-actual-api-key-here
```

### 2.7 Start Backend Server
```bash
uvicorn app.main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

**Keep this terminal open!**

### 2.8 Test Backend
Open browser and go to: http://localhost:8000/docs

You should see the FastAPI Swagger documentation.

## Step 3: Frontend Setup

### 3.1 Open New Terminal
Keep backend terminal running and open a new terminal.

### 3.2 Navigate to Frontend
```bash
cd C:\Users\BALU\OneDrive\Desktop\resume\orbit-platform\frontend
```

### 3.3 Install Node Dependencies
```bash
npm install
```

This will install all required packages. It may take a few minutes.

### 3.4 Configure Environment
```bash
# Copy the example file
cp .env.example .env
```

The default configuration should work. `.env` should contain:
```
REACT_APP_API_URL=http://localhost:8000
```

### 3.5 Start Frontend Server
```bash
npm start
```

The application will automatically open in your browser at:
http://localhost:3000

**Keep this terminal open!**

## Step 4: First-Time Setup

### 4.1 Create Account
1. Click "Sign Up"
2. Fill in:
   - Full Name
   - Email
   - Password (minimum 6 characters)
   - Role: Select "Job Seeker" or "Recruiter"
3. Click "Sign Up"

### 4.2 Update Profile
1. Go to Dashboard
2. Add your skills and interests (this is needed for Career Twin feature)

## Step 5: Test All Features

### 5.1 Test Resume Analyzer
1. Click "Resume Analyzer"
2. Upload a PDF or DOCX resume
3. Select "Standard Mode" or "AI-Powered Mode"
4. Click "Analyze Resume"
5. View ATS score and feedback

### 5.2 Test Resume Builder
1. Click "Resume Builder"
2. Fill in personal information
3. Add skills, education, experience
4. Select a template
5. Click "Create Resume"

### 5.3 Test Mock Interview
1. Click "Mock Interview"
2. Select role and difficulty
3. Set number of questions
4. Click "Start Interview"
5. Answer questions
6. View results

### 5.4 Test Career Twin
1. Click "Career Twin"
2. Click "Find My Career Twin"
3. View matched career and roadmap

### 5.5 Test Jobs
1. Click "Jobs"
2. Browse available jobs
3. Click on a job to view details

### 5.6 Test Analytics
1. Click "Analytics"
2. View your progress charts

## Troubleshooting

### Backend Issues

**Problem**: ModuleNotFoundError
**Solution**: Make sure virtual environment is activated and all dependencies are installed:
```bash
pip install -r requirements.txt
```

**Problem**: MongoDB connection error
**Solution**: Make sure MongoDB is running:
```bash
# Windows
net start MongoDB

# Check if mongod process is running
tasklist | findstr mongod
```

**Problem**: spaCy model not found
**Solution**: Download the model:
```bash
python -m spacy download en_core_web_sm
```

**Problem**: Gemini API errors
**Solution**:
- Verify API key is correct in `.env`
- Check if you have API quota remaining
- Test with "Standard Mode" instead of "AI-Powered Mode"

### Frontend Issues

**Problem**: Cannot connect to backend
**Solution**:
- Make sure backend is running on port 8000
- Check `REACT_APP_API_URL` in `.env`
- Verify no CORS errors in browser console

**Problem**: Blank page after login
**Solution**:
- Clear browser localStorage
- Refresh the page
- Check browser console for errors

**Problem**: npm install fails
**Solution**:
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

## Running in Production

### Backend
```bash
# Use production server like Gunicorn
gunicorn app.main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

### Frontend
```bash
# Build optimized production bundle
npm run build

# Serve using a static file server
npx serve -s build -l 3000
```

## System Requirements

### Minimum
- RAM: 4GB
- Disk: 5GB free space
- Internet: Stable connection for Gemini API

### Recommended
- RAM: 8GB
- Disk: 10GB free space
- CPU: Quad-core processor

## Next Steps

1. Customize skill database: `backend/app/data/skills_database.json`
2. Add more career profiles: `backend/app/data/career_profiles.json`
3. Customize resume templates in `backend/app/utils/pdf_generator.py`
4. Modify frontend styles in respective CSS files

## Support

For issues:
1. Check terminal logs for errors
2. Check browser console (F12) for frontend errors
3. Verify all services are running
4. Ensure API keys are correct

## Important Notes

- Keep backend and frontend terminals running while using the app
- MongoDB must be running at all times
- Gemini API requires internet connection
- First analysis might be slow as models load
- Browser localStorage is used for authentication

Good luck with your final year project! 🚀
