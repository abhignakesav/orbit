# ORBIT - Optimized Resume Builder with Intelligent Talent Insights

A comprehensive AI-powered career enhancement platform for B.Tech final year project.

## Features

### Core Modules

1. **Resume Analyzer**
   - Dual-Mode Analysis (Standard & AI-Powered)
   - Real ATS Scoring using TF-IDF + Cosine Similarity
   - Visual score gauge with color-coded feedback
   - Skill extraction using spaCy NER
   - Section completeness analysis
   - Job matching (top 10 matching jobs)
   - Gemini AI semantic feedback

2. **Resume Builder**
   - Professional ATS-compatible templates
   - Live preview
   - Structured input sections
   - PDF export
   - Areas of interest section
   - Multiple template options

3. **AI Mock Interview**
   - Role-specific dynamic questions
   - Adjustable difficulty (Easy, Medium, Hard)
   - Question types: Technical, Behavioral, Situational
   - Non-repeated questions using Gemini AI
   - Real-time answer evaluation
   - Detailed feedback and scoring
   - Mic integration ready

4. **Career Twin Finder**
   - Skill-based career matching using cosine similarity
   - Career profile dataset analysis
   - Missing skills identification
   - AI-generated learning roadmap
   - Personalized growth path

5. **Analytics Dashboard**
   - ATS score trends
   - Skill distribution charts
   - Interview performance tracking
   - Resume history
   - Progress visualization

6. **Job Portal**
   - Browse active jobs
   - Resume-job matching
   - Application tracking
   - ATS-based ranking

7. **Recruiter Dashboard**
   - Post job openings
   - View applicants
   - ATS-based candidate ranking
   - Shortlisting system

## Technology Stack

### Frontend
- **Framework**: React (JavaScript - NO TypeScript)
- **Styling**: Plain CSS (NO Tailwind, NO UI frameworks)
- **Routing**: React Router 6
- **HTTP Client**: Axios
- **Charts**: Recharts

### Backend
- **Framework**: FastAPI (Python)
- **Database**: MongoDB (Motor for async)
- **Authentication**: JWT (python-jose, passlib)
- **AI Engine**: Google Gemini API (gemini-2.0-flash-exp)
- **NLP**: spaCy, NLTK
- **ML**: Scikit-learn (TF-IDF, Cosine Similarity)
- **Document Processing**: PyPDF2, python-docx
- **PDF Generation**: FPDF2

## Setup Instructions

### Prerequisites

- Python 3.9+
- Node.js 16+
- MongoDB 5.0+
- Google Gemini API Key

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Download spaCy model:
```bash
python -m spacy download en_core_web_sm
```

5. Setup MongoDB:
   - Install MongoDB from https://www.mongodb.com/try/download/community
   - Start MongoDB service

6. Configure environment:
```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:
```
GEMINI_API_KEY=your-api-key-here
```

Get API key from: https://makersuite.google.com/app/apikey

7. Run backend:
```bash
uvicorn app.main:app --reload --port 8000
```

Backend will run on: http://localhost:8000
API Documentation: http://localhost:8000/docs

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment:
```bash
cp .env.example .env
```

4. Run frontend:
```bash
npm start
```

Frontend will open at: http://localhost:3000

## Project Structure

```
orbit-platform/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── models/         # Pydantic models
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   │   ├── nlp_service.py
│   │   │   ├── ats_scorer.py
│   │   │   ├── gemini_service.py
│   │   │   └── ...
│   │   ├── database/       # MongoDB connection
│   │   ├── utils/          # Utilities
│   │   └── data/           # Skills database, career profiles
│   ├── requirements.txt
│   └── README.md
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   ├── package.json
│   └── README.md
└── README.md
```

## How It Works

### ATS Scoring Algorithm

1. **Text Extraction**: PyPDF2/python-docx extracts text from resume
2. **NLP Processing**:
   - Tokenization using NLTK
   - Skill extraction using spaCy NER + skill dictionary
   - Named entity recognition
3. **Scoring Components**:
   - Format Score (30%): Structure, sections, contact info
   - Keyword Score (30%): Skills density, action verbs
   - Section Completeness (25%): Required sections present
   - Skill Match Score (25%): Skill diversity and quantity
4. **Job Matching**:
   - TF-IDF vectorization of resume and job descriptions
   - Cosine similarity calculation
   - Top 10 matches returned
5. **AI Feedback**: Gemini provides semantic analysis

### Mock Interview System

1. **Question Generation**: Gemini AI generates dynamic, non-repeated questions
2. **Question Storage**: Tracks previous questions per user session
3. **Answer Evaluation**: Gemini evaluates based on keywords and quality
4. **Scoring**: 0-100 score with detailed feedback
5. **Summary**: Overall performance analysis

### Career Twin Matching

1. **Profile Vectorization**: TF-IDF on user skills + interests
2. **Similarity Calculation**: Cosine similarity with career profiles dataset
3. **Best Match**: Highest similarity score career
4. **Gap Analysis**: Identify missing skills
5. **Roadmap Generation**: Gemini creates personalized learning path

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile

### Resume
- `POST /api/resume/upload-analyze` - Upload & analyze
- `POST /api/resume/create` - Create from form
- `GET /api/resume/my-resumes` - Get all resumes
- `POST /api/resume/match-jobs/{id}` - Find matching jobs

### Interview
- `POST /api/interview/start` - Start interview
- `POST /api/interview/{id}/answer` - Submit answer
- `POST /api/interview/{id}/complete` - Complete interview

### Career Twin
- `POST /api/career-twin/find` - Find career match
- `GET /api/career-twin/find-from-profile` - Find from user profile

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard data
- `GET /api/analytics/skill-growth` - Skill growth over time

### Jobs
- `GET /api/jobs/` - Get all jobs
- `POST /api/jobs/{id}/apply` - Apply to job

### Recruiter
- `POST /api/recruiter/jobs` - Post job
- `GET /api/recruiter/jobs/{id}/applicants` - Get applicants

## Testing

1. Start MongoDB
2. Start backend server
3. Start frontend server
4. Navigate to http://localhost:3000
5. Sign up as a new user
6. Test all features

### Test Flow
```
Sign Up → Upload Resume → Get ATS Score → View Matched Jobs →
Take Mock Interview → Find Career Twin → View Analytics
```

## Academic Context

This is a B.Tech final year project demonstrating:
- Full-stack development
- AI/ML integration
- Real-world NLP applications
- Database design
- RESTful API design
- Modern web development practices

## Notes

- No mock data - all functionality is real and working
- Real ATS scoring using industry-standard algorithms
- Real AI integration with Google Gemini
- Production-ready code structure
- Clean architecture with separation of concerns

## License

Academic Project - B.Tech Final Year

## Contributors

Developed as a comprehensive final year engineering project.
