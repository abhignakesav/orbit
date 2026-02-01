# ORBIT Backend API

Optimized Resume Builder with Intelligent Talent Insights - FastAPI Backend

## Features

- JWT Authentication
- Real ATS Scoring (TF-IDF + Cosine Similarity)
- Google Gemini AI Integration
- NLP Processing (spaCy, NLTK)
- Resume Analysis & Builder
- AI Mock Interviews
- Career Twin Finder
- Job Matching System
- Analytics Dashboard
- Recruiter Dashboard

## Setup Instructions

### 1. Install Dependencies

First, install Python 3.9+. Then install required packages:

```bash
pip install -r requirements.txt
```

### 2. Download SpaCy Model

```bash
python -m spacy download en_core_web_sm
```

### 3. Install MongoDB

Download and install MongoDB from https://www.mongodb.com/try/download/community

Start MongoDB service:
```bash
# Windows
mongod

# Linux/Mac
sudo systemctl start mongod
```

### 4. Configure Environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
GEMINI_API_KEY=your-api-key-here
```

Get your Gemini API key from: https://makersuite.google.com/app/apikey

### 5. Run the Server

```bash
# Development mode with auto-reload
uvicorn app.main:app --reload --port 8000

# Or using Python directly
python -m app.main
```

API will be available at: http://localhost:8000
API Documentation: http://localhost:8000/docs

## Project Structure

```
backend/
├── app/
│   ├── main.py                 # FastAPI application
│   ├── config.py               # Configuration settings
│   ├── models/                 # Pydantic models
│   │   ├── user.py
│   │   ├── resume.py
│   │   ├── job.py
│   │   └── interview.py
│   ├── routes/                 # API endpoints
│   │   ├── auth.py
│   │   ├── resume.py
│   │   ├── interview.py
│   │   ├── career_twin.py
│   │   ├── analytics.py
│   │   ├── recruiter.py
│   │   └── jobs.py
│   ├── services/               # Business logic
│   │   ├── nlp_service.py      # NLP processing
│   │   ├── ats_scorer.py       # ATS scoring
│   │   ├── gemini_service.py   # AI integration
│   │   ├── career_twin_service.py
│   │   ├── auth_service.py
│   │   ├── resume_service.py
│   │   └── interview_service.py
│   ├── database/               # MongoDB connection
│   │   └── mongodb.py
│   ├── utils/                  # Utilities
│   │   ├── jwt_utils.py
│   │   ├── file_parser.py
│   │   └── pdf_generator.py
│   └── data/                   # Static data
│       ├── skills_database.json
│       └── career_profiles.json
├── requirements.txt
├── .env.example
└── README.md
```

## API Endpoints

### Authentication
- POST `/api/auth/signup` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/me` - Get current user
- PUT `/api/auth/profile` - Update profile

### Resume
- POST `/api/resume/upload-analyze` - Upload & analyze resume
- POST `/api/resume/create` - Create resume from form
- GET `/api/resume/my-resumes` - Get user's resumes
- GET `/api/resume/{id}` - Get resume by ID
- PUT `/api/resume/{id}` - Update resume
- DELETE `/api/resume/{id}` - Delete resume
- POST `/api/resume/match-jobs/{id}` - Find matching jobs

### Interview
- POST `/api/interview/start` - Start mock interview
- POST `/api/interview/{id}/answer` - Submit answer
- POST `/api/interview/{id}/complete` - Complete interview
- GET `/api/interview/my-interviews` - Get user's interviews
- GET `/api/interview/{id}` - Get interview details

### Career Twin
- POST `/api/career-twin/find` - Find career twin
- POST `/api/career-twin/find-top-matches` - Find top matches
- GET `/api/career-twin/find-from-profile` - Find from user profile

### Analytics
- GET `/api/analytics/dashboard` - Get dashboard data
- GET `/api/analytics/skill-growth` - Get skill growth
- GET `/api/analytics/interview-performance` - Get interview performance

### Jobs (User)
- GET `/api/jobs/` - Get all active jobs
- GET `/api/jobs/{id}` - Get job details
- POST `/api/jobs/{id}/apply` - Apply to job
- GET `/api/jobs/my/applications` - Get user's applications

### Recruiter
- POST `/api/recruiter/jobs` - Post new job
- GET `/api/recruiter/jobs` - Get recruiter's jobs
- GET `/api/recruiter/jobs/{id}` - Get job details
- PUT `/api/recruiter/jobs/{id}` - Update job
- DELETE `/api/recruiter/jobs/{id}` - Close job
- GET `/api/recruiter/jobs/{id}/applicants` - Get applicants
- PUT `/api/recruiter/applications/{id}` - Update application status

## How It Works

### 1. Resume Analysis
- Extracts text from PDF/DOCX using PyPDF2/python-docx
- Cleans and tokenizes text using NLTK
- Extracts skills using spaCy NER + skill dictionary
- Calculates ATS score using:
  - Format Score (structure, sections, contact info)
  - Keyword Score (skills density, action verbs)
  - Section Completeness Score
  - Skill Match Score (diversity, quantity)
- Uses TF-IDF vectorization and Cosine Similarity for job matching
- Gemini AI provides semantic feedback on experience quality

### 2. Mock Interview
- Gemini generates dynamic, role-specific questions
- Questions categorized as: Technical, Behavioral, Situational
- Difficulty levels: Easy, Medium, Hard
- Tracks question history to avoid repeats
- Evaluates answers using Gemini AI
- Provides detailed feedback and scoring

### 3. Career Twin Finder
- Uses TF-IDF + Cosine Similarity on career profiles
- Matches based on skills, education, interests
- Calculates similarity score
- Identifies matched and missing skills
- Generates AI-powered learning roadmap

### 4. Job Matching
- Compares resume with job descriptions
- Uses TF-IDF vectorization
- Calculates cosine similarity scores
- Returns top 10 matching jobs
- Shows matched and missing skills

## Technologies Used

- **Framework**: FastAPI
- **Database**: MongoDB (Motor for async)
- **Authentication**: JWT (python-jose, passlib)
- **AI**: Google Gemini API (gemini-2.0-flash-exp)
- **NLP**: spaCy, NLTK
- **ML**: Scikit-learn (TF-IDF, Cosine Similarity)
- **Document Processing**: PyPDF2, python-docx
- **PDF Generation**: FPDF2

## Notes

- Make sure MongoDB is running before starting the server
- Add your Gemini API key to .env file
- The first run will download NLTK data automatically
- SpaCy model must be downloaded manually
- All API endpoints (except /auth/signup and /auth/login) require JWT authentication
- Pass token in header: `Authorization: Bearer <token>`

## Testing

Test endpoints using the built-in Swagger UI at http://localhost:8000/docs

Or use curl:

```bash
# Signup
curl -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123","full_name":"John Doe","role":"user"}'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

## License

Academic Project - B.Tech Final Year
