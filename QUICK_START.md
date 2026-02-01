# ORBIT - Quick Start Guide

Your API key has been configured! Follow these steps to get started.

## ✅ Pre-configured

Your `.env` file has been created with:
- ✓ Gemini API Key configured
- ✓ MongoDB settings
- ✓ JWT configuration

## 🚀 Start in 5 Minutes

### Step 1: Install MongoDB (One-time)

**Windows:**
```bash
# Download installer from:
https://www.mongodb.com/try/download/community

# After installation, start MongoDB:
net start MongoDB
```

**Mac:**
```bash
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongod
```

### Step 2: Setup Backend

Open Terminal 1:
```bash
cd C:\Users\BALU\OneDrive\Desktop\resume\orbit-platform\backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate

# Activate (Mac/Linux)
source venv/bin/activate

# Install dependencies (takes 2-3 minutes)
pip install -r requirements.txt

# Download spaCy model
python -m spacy download en_core_web_sm

# Test Gemini API (optional but recommended)
python test_gemini.py

# Start backend server
uvicorn app.main:app --reload
```

✅ Backend running at: http://localhost:8000

### Step 3: Setup Frontend

Open Terminal 2:
```bash
cd C:\Users\BALU\OneDrive\Desktop\resume\orbit-platform\frontend

# Install dependencies (takes 2-3 minutes)
npm install

# Start frontend
npm start
```

✅ Frontend opens at: http://localhost:3000

## 🎯 First Use

1. **Sign Up**
   - Go to http://localhost:3000
   - Click "Sign Up"
   - Create account (use any email, password min 6 chars)
   - Choose role: "Job Seeker"

2. **Test Resume Analyzer**
   - Click "Resume Analyzer"
   - Upload a PDF or DOCX resume
   - Select "AI-Powered Mode" (to test Gemini)
   - Click "Analyze Resume"
   - View ATS score and AI feedback

3. **Test Mock Interview**
   - Click "Mock Interview"
   - Select role: "Software Engineer"
   - Difficulty: "Medium"
   - Questions: 3
   - Click "Start Interview"
   - Answer questions and see AI evaluation

## ⚡ Quick Commands

**Backend:**
```bash
cd backend
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
uvicorn app.main:app --reload
```

**Frontend:**
```bash
cd frontend
npm start
```

**Test Gemini:**
```bash
cd backend
venv\Scripts\activate
python test_gemini.py
```

## 🔍 Verify Setup

### Check MongoDB
```bash
mongosh
# Should connect without errors
```

### Check Backend
Open: http://localhost:8000/docs
- Should see Swagger API documentation

### Check Frontend
Open: http://localhost:3000
- Should see login page

### Check Gemini API
```bash
cd backend
python test_gemini.py
```
Should output: "✅ SUCCESS: Gemini API configured correctly!"

## 🐛 Common Issues

**Problem: MongoDB not running**
```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Problem: Port already in use**
```bash
# Backend on different port
uvicorn app.main:app --reload --port 8001

# Update frontend .env:
REACT_APP_API_URL=http://localhost:8001
```

**Problem: Module not found**
```bash
# Backend
pip install -r requirements.txt

# Frontend
npm install
```

**Problem: Gemini API error**
- Check internet connection
- Verify API key in `.env`
- Run `python test_gemini.py`
- Check quota: https://aistudio.google.com/

## 📱 Test All Features

1. ✅ Resume Analyzer (AI-Powered mode)
2. ✅ Resume Builder
3. ✅ Mock Interview
4. ✅ Career Twin Finder
5. ✅ Jobs Portal
6. ✅ Analytics Dashboard

## 🎓 For Presentation

Key points to highlight:
- Real ATS scoring (not random)
- AI integration (Gemini)
- NLP processing (spaCy, NLTK)
- Machine Learning (TF-IDF, Cosine Similarity)
- Full-stack architecture
- Modern tech stack

## 📞 Need Help?

1. Check terminal logs for errors
2. Open browser console (F12) for frontend errors
3. Run test scripts to verify configuration
4. Check `SETUP_GUIDE.md` for detailed troubleshooting

---

**Everything is pre-configured and ready to run!** 🚀

Your API key is set, database configuration is ready.
Just install dependencies and start the servers!
