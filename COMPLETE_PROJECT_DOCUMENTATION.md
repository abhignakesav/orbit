# ORBIT - Complete Project Documentation

## Optimized Resume Builder with Intelligent Talent Insights

---

## 📋 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Project Overview](#project-overview)
3. [Features & Modules](#features--modules)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [Database Design](#database-design)
7. [API Documentation](#api-documentation)
8. [Frontend Pages](#frontend-pages)
9. [AI Integration](#ai-integration)
10. [Algorithms & Methodologies](#algorithms--methodologies)
11. [Security Implementation](#security-implementation)
12. [Setup & Installation](#setup--installation)
13. [System Requirements](#system-requirements)
14. [Project Statistics](#project-statistics)
15. [Use Cases & User Flow](#use-cases--user-flow)
16. [Performance & Optimization](#performance--optimization)
17. [Future Enhancements](#future-enhancements)
18. [Testing Strategy](#testing-strategy)
19. [Deployment Guide](#deployment-guide)
20. [Conclusion](#conclusion)

---

## 1. Executive Summary

**ORBIT** is an AI-powered career enhancement platform designed to revolutionize the job search and recruitment process. Built as a B.Tech final year project, it combines advanced Natural Language Processing (NLP), Machine Learning (ML), and Artificial Intelligence (AI) to provide comprehensive career services.

### Key Statistics

- **Total Files**: 80+ files
- **API Endpoints**: 30+ endpoints
- **Frontend Pages**: 12 pages
- **Features**: 9 major modules
- **Technologies**: 15+ integrated technologies
- **Lines of Code**: ~10,000+ lines

### Problem Statement

Job seekers struggle with:

- Creating ATS-compliant resumes
- Understanding why their applications get rejected
- Preparing for technical interviews
- Finding suitable career paths
- Matching skills with job requirements

### Solution

ORBIT provides an end-to-end platform that:

- Analyzes resumes with real ATS scoring
- Generates professional resumes
- Conducts AI-powered mock interviews
- Suggests personalized career paths
- Matches candidates with suitable jobs
- Connects recruiters with qualified candidates

---

## 2. Project Overview

### 2.1 Vision

To democratize career advancement by providing AI-powered tools that level the playing field for all job seekers.

### 2.2 Mission

Empower individuals with intelligent insights, automated analysis, and personalized guidance to accelerate their career growth.

### 2.3 Target Audience

- **Job Seekers**: Fresh graduates, working professionals, career changers
- **Recruiters**: HR professionals, hiring managers, talent acquisition teams
- **Students**: College students preparing for placements

### 2.4 Unique Selling Points (USPs)

1. **Real ATS Scoring**: Unlike competitors, uses actual TF-IDF + Cosine Similarity algorithms
2. **AI-Powered Feedback**: Google Gemini 2.0 Flash integration for semantic analysis
3. **Comprehensive Platform**: 9 integrated modules in one platform
4. **No Black Box**: Transparent scoring with detailed breakdowns
5. **Free to Use**: No subscription fees or hidden costs

---

## 3. Features & Modules

### 3.1 Resume Analyzer ⚡

**Purpose**: Analyze resume quality and ATS compatibility

**Key Features**:

- **Dual-Mode Analysis**:
  - Standard Mode: Quick TF-IDF analysis
  - AI Mode: Deep semantic analysis with Gemini
- **Real ATS Scoring**:
  - Format Score (25%)
  - Keyword Match Score (35%)
  - Section Completeness (20%)
  - Skill Analysis (20%)
- **File Support**: PDF and DOCX formats
- **Skill Extraction**: spaCy NER-based skill detection
- **Job Matching**: Top 10 matching jobs based on skills
- **Visual Dashboard**: Color-coded score gauge (Red < 60, Yellow 60-80, Green > 80)

**Technical Implementation**:

```python
# ATS Scoring Algorithm
ATS Score = (Format Score × 0.25) +
            (Keyword Match × 0.35) +
            (Section Completeness × 0.20) +
            (Skill Score × 0.20)

# TF-IDF Vectorization
vectorizer = TfidfVectorizer(max_features=1000, ngram_range=(1, 2))
resume_vector = vectorizer.fit_transform([resume_text])
job_vector = vectorizer.transform([job_description])
similarity = cosine_similarity(resume_vector, job_vector)
```

**Output**:

- Overall ATS Score (0-100)
- Score breakdown by category
- Extracted skills list
- Missing skills for target role
- Section completeness checklist
- Top 10 matching jobs
- Actionable suggestions
- AI semantic feedback (AI mode)

---

### 3.2 Resume Builder 📝

**Purpose**: Create professional, ATS-optimized resumes

**Key Features**:

- **Multi-Section Input**:
  - Personal Information (Name, Email, Phone, LinkedIn, GitHub)
  - Professional Summary
  - Education (Multiple entries with GPA)
  - Work Experience (Multiple entries with bullet points)
  - Technical Skills (Tag-based input)
  - Projects (With technologies and links)
  - Certifications
  - Areas of Interest
- **Template Options**:
  - Modern (Clean, minimalist design)
  - Classic (Traditional format)
  - Professional (Corporate style)
  - Creative (Bold, innovative layout)

- **Features**:
  - Live preview
  - PDF export
  - Save to database
  - Edit existing resumes
  - Version control

**Technical Implementation**:

- Frontend: React forms with controlled components
- Backend: FPDF2 for PDF generation
- Storage: MongoDB for resume data
- File System: Generated PDFs stored in uploads/generated/

**Data Model**:

```json
{
  "personal_info": {
    "name": "string",
    "email": "string",
    "phone": "string",
    "linkedin": "string",
    "github": "string"
  },
  "professional_summary": "string",
  "education": [
    {
      "institution": "string",
      "degree": "string",
      "field": "string",
      "start_date": "string",
      "end_date": "string",
      "gpa": "string"
    }
  ],
  "experience": [
    {
      "company": "string",
      "position": "string",
      "start_date": "string",
      "end_date": "string",
      "description": ["string"],
      "current": boolean
    }
  ],
  "skills": ["string"],
  "projects": [
    {
      "name": "string",
      "description": "string",
      "technologies": ["string"],
      "link": "string"
    }
  ],
  "certifications": ["string"],
  "areas_of_interest": ["string"]
}
```

---

### 3.3 AI Mock Interview 🎤

**Purpose**: Practice interviews with AI-generated questions

**Key Features**:

- **Role Selection**: 7 predefined roles
  - Software Engineer
  - Data Scientist
  - Frontend Developer
  - Backend Developer
  - Full Stack Developer
  - DevOps Engineer
  - Product Manager

- **Difficulty Levels**: Easy, Medium, Hard
- **Question Types**:
  - Technical (50%)
  - Behavioral (30%)
  - Situational (20%)

- **AI Generation**: Google Gemini generates unique questions
- **Non-Repetition**: Session tracking prevents duplicate questions
- **Real-Time Evaluation**:
  - Answer quality score (0-100)
  - Detailed feedback
  - Improvement suggestions
  - Strengths and weaknesses

**User Flow**:

1. Select target role
2. Choose difficulty level
3. Start interview session
4. Answer questions one by one
5. Get immediate feedback
6. View comprehensive report
7. Track progress over time

**Technical Implementation**:

```python
# Question Generation Prompt
prompt = f"""Generate a {difficulty} {question_type} interview question for a {role} position.
Requirements:
- Relevant to {role} responsibilities
- Appropriate for {difficulty} level
- Not repeated from: {previous_questions}
- Include evaluation criteria
"""

# Answer Evaluation
evaluation = gemini.generate_content(f"""
Evaluate this interview answer:
Question: {question}
Answer: {answer}
Provide:
1. Score (0-100)
2. Strengths
3. Weaknesses
4. Improvement suggestions
""")
```

**Performance Tracking**:

- Interview history
- Average scores per role
- Improvement trends
- Common weak areas
- Recommended practice areas

---

### 3.4 Career Twin Finder 👥

**Purpose**: Find similar career profiles and get personalized roadmaps

**Key Features**:

- **Quick Skill Selection**: 18 predefined common skills
  - Programming Languages: Python, JavaScript, Java, C++, etc.
  - Frameworks: React, Node.js, Django, Spring, etc.
  - Tools: Git, Docker, AWS, etc.

- **Interest Selection**: 9 career interests
  - Web Development
  - Mobile Development
  - Data Science
  - Machine Learning
  - Cloud Computing
  - Cybersecurity
  - DevOps
  - Game Development
  - UI/UX Design

- **Custom Input**: Add unique skills and interests

- **Career Match Algorithm**:
  - Cosine similarity on skill vectors
  - Interest-based filtering
  - Experience level consideration
  - Career profile dataset matching

- **Output**:
  - Top matching career profiles
  - Match percentage
  - Missing skills for target career
  - AI-generated learning roadmap
  - Resource recommendations
  - Estimated time to proficiency

**Career Profiles Dataset** (8 profiles):

```json
[
  {
    "title": "Full Stack Developer",
    "skills": ["JavaScript", "React", "Node.js", "MongoDB", "Express", "Git"],
    "interests": ["Web Development", "Backend Development"],
    "experience_level": "Mid",
    "salary_range": "$70k-$120k"
  },
  {
    "title": "Data Scientist",
    "skills": [
      "Python",
      "Machine Learning",
      "Pandas",
      "NumPy",
      "SQL",
      "TensorFlow"
    ],
    "interests": ["Data Science", "Machine Learning", "Analytics"],
    "experience_level": "Mid",
    "salary_range": "$80k-$140k"
  }
  // ... 6 more profiles
]
```

**Matching Algorithm**:

```python
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.feature_extraction.text import TfidfVectorizer

# Create skill vectors
user_skills = " ".join(user_skills_list)
profile_skills = [" ".join(p["skills"]) for p in career_profiles]

# TF-IDF Vectorization
vectorizer = TfidfVectorizer()
vectors = vectorizer.fit_transform([user_skills] + profile_skills)

# Calculate similarity
user_vector = vectors[0:1]
profile_vectors = vectors[1:]
similarities = cosine_similarity(user_vector, profile_vectors)[0]

# Rank profiles
matches = sorted(zip(career_profiles, similarities),
                key=lambda x: x[1], reverse=True)
```

---

### 3.5 Career Path Generator 🗺️

**Purpose**: Generate personalized career roadmaps with AI

**Key Features**:

- **Role Selection**: 12+ tech roles
  - Software Engineer
  - Data Scientist
  - Machine Learning Engineer
  - DevOps Engineer
  - Cloud Architect
  - Cybersecurity Specialist
  - Product Manager
  - UI/UX Designer
  - Mobile Developer
  - Blockchain Developer
  - Game Developer
  - QA Engineer

- **Current Skills Input**: Optional skill listing
- **Experience Level**: Entry, Mid-Level, Senior

- **Comprehensive Roadmap**:
  - **Timeline**: Estimated time to proficiency (6-24 months)
  - **Salary Progression**: Entry → Mid → Senior level
  - **Learning Phases**: 3-5 phases with duration
  - **Skills per Phase**: Technical and soft skills
  - **Projects**: Portfolio-worthy projects
  - **Resources**: Courses, books, tutorials
  - **Certifications**: Industry-recognized certifications
  - **Networking Tips**: Community engagement strategies
  - **Interview Prep**: Role-specific preparation guide
  - **Career Growth**: Job title progression
  - **Target Companies**: Companies hiring for the role

**AI Generation Process**:

```python
prompt = f"""Create a comprehensive career path for: {target_role}
Current skills: {current_skills}
Experience level: {experience_level}

Provide:
1. Timeline to proficiency
2. Salary ranges (Entry/Mid/Senior)
3. Learning phases with skills
4. Project recommendations
5. Resource suggestions
6. Certifications
7. Networking strategies
8. Interview preparation
9. Career progression path
10. Target companies
"""

career_path = gemini_service.generate_career_path(prompt)
```

**Sample Output Structure**:

```json
{
  "role": "Software Engineer",
  "time_to_proficiency": "12-18 months",
  "salary_ranges": {
    "entry": "$60k-$80k",
    "mid": "$80k-$120k",
    "senior": "$120k-$180k"
  },
  "phases": [
    {
      "phase": "Foundation",
      "duration": "3-4 months",
      "skills": ["Data Structures", "Algorithms", "OOP"],
      "projects": ["Build a Calculator", "Todo App"]
    }
    // ... more phases
  ],
  "certifications": ["AWS Certified Developer", "Google Cloud Associate"],
  "target_companies": ["Google", "Microsoft", "Amazon", "Meta"]
}
```

---

### 3.6 Job Portal 💼

**Purpose**: Browse and apply for jobs with resume matching

**Key Features**:

- **Job Browsing**:
  - View all active job postings
  - Filter by experience level
  - Search by keywords
  - Sort by posted date
  - Company information

- **Job Details**:
  - Title and company
  - Full description
  - Required skills
  - Experience level (Entry/Mid/Senior)
  - Location
  - Job type (Full-time/Part-time/Contract)
  - Salary range
  - Number of applicants

- **Resume-Job Matching**:
  - Match percentage for each job
  - Matched skills highlighted
  - Missing skills identified
  - Apply with best-matching resume

- **Application Methods**:
  - Apply with existing resume
  - Upload new resume while applying
  - Automatic ATS scoring during application

**Technical Implementation**:

```python
# Job Matching Algorithm
def match_resume_to_job(resume_skills, job_required_skills):
    resume_set = set(skill.lower() for skill in resume_skills)
    job_set = set(skill.lower() for skill in job_required_skills)

    matched_skills = resume_set.intersection(job_set)
    missing_skills = job_set.difference(resume_set)

    match_percentage = (len(matched_skills) / len(job_set)) * 100

    return {
        "match_percentage": match_percentage,
        "matched_skills": list(matched_skills),
        "missing_skills": list(missing_skills)
    }
```

---

### 3.7 My Applications 📋

**Purpose**: Track job application status

**Key Features**:

- **Application Overview**:
  - All applications in one place
  - Status tracking (Pending/Shortlisted/Rejected)
  - Application date
  - Job details
  - ATS score for each application

- **Status Categories**:
  - ⏳ **Pending**: Under recruiter review
  - ✅ **Shortlisted**: Selected for next round
  - ❌ **Rejected**: Application not selected

- **Application Details**:
  - Job title and company
  - Applied date
  - Resume used
  - ATS score achieved
  - Required skills
  - Status with color coding

- **Real-Time Updates**:
  - Automatic status refresh
  - Email notifications (planned)
  - Status change alerts

**User Interface**:

- Card-based layout
- Color-coded status badges
- Quick view of all applications
- Detailed view on click
- Filter by status
- Sort by date

---

### 3.8 Recruiter Dashboard 👔

**Purpose**: Manage job postings and applicants

**Key Features**:

- **Job Management**:
  - Create job postings
  - Edit job details
  - Close/reopen positions
  - View applicant count
  - Track posting performance

- **Applicant Management**:
  - View all applicants for each job
  - ATS-based ranking
  - Detailed candidate profiles
  - Email and contact information
  - Skills overview
  - Resume access

- **Shortlisting System**:
  - One-click shortlist
  - One-click reject
  - Status tracking
  - Bulk actions (planned)

- **Applicant Profile View**:
  - Full name and email
  - ATS score with visual bar
  - Skills list
  - Professional summary
  - Work experience details
  - Education background
  - Application date
  - Current status

**Dashboard Layout**:

```
┌─────────────────────────────────────────────────────┐
│                 Recruiter Dashboard                  │
├──────────────┬──────────────────┬───────────────────┤
│              │                  │                   │
│  Posted Jobs │   Applicants     │  Selected Profile │
│              │   (for job)      │   (details)       │
│  - Job 1     │  - Candidate 1   │  Name: John Doe   │
│  - Job 2     │  - Candidate 2   │  Email: j@e.com   │
│  - Job 3     │  - Candidate 3   │  ATS: 85/100      │
│              │                  │  Skills: [...]    │
│              │                  │  Experience: ...  │
│              │                  │  [Shortlist] [X]  │
└──────────────┴──────────────────┴───────────────────┘
```

**Workflow**:

1. Recruiter posts job
2. Candidates apply
3. System ranks by ATS score
4. Recruiter reviews profiles
5. Shortlist or reject
6. Contact shortlisted candidates
7. Close position when filled

---

### 3.9 Analytics Dashboard 📊

**Purpose**: Visualize career progress and insights

**Key Features**:

- **Resume Analytics**:
  - ATS score trends over time
  - Score improvement tracking
  - Resume version comparison
  - Best performing resume

- **Skill Analytics**:
  - Skill distribution pie chart
  - Technical vs. soft skills
  - In-demand skills
  - Skill gaps analysis

- **Interview Performance**:
  - Average scores by role
  - Performance trends
  - Improvement rate
  - Weak areas identification

- **Application Analytics**:
  - Application success rate
  - Status distribution
  - Average ATS scores
  - Industry-wise applications

- **Career Insights**:
  - Career match scores
  - Growth trajectory
  - Recommended next steps
  - Benchmarking against peers

**Visualization Components**:

- **Line Charts**: Score trends, performance over time
- **Pie Charts**: Skill distribution, status breakdown
- **Bar Charts**: Role-wise scores, application counts
- **Gauges**: Current ATS score, interview performance
- **Tables**: Detailed data views

**Technical Stack**:

- Frontend: Recharts library
- Data: MongoDB aggregation queries
- Real-time: WebSocket updates (planned)

---

## 4. Technology Stack

### 4.1 Frontend Technologies

| Technology    | Version  | Purpose                     |
| ------------- | -------- | --------------------------- |
| React         | 18.2.0   | UI framework                |
| React Router  | 6.20.0   | Navigation                  |
| Axios         | 1.6.2    | HTTP client                 |
| Recharts      | 2.10.3   | Data visualization          |
| Lucide React  | 0.294.0  | Icons                       |
| Framer Motion | 10.16.16 | Animations                  |
| Plain CSS     | -        | Styling (No Tailwind)       |
| JavaScript    | ES6+     | Programming (No TypeScript) |

**Why React?**

- Component-based architecture
- Virtual DOM for performance
- Rich ecosystem
- Easy state management
- Reusable components

**Why Plain CSS?**

- Full control over styling
- No framework overhead
- Better performance
- Custom design flexibility
- Learning fundamentals

---

### 4.2 Backend Technologies

| Technology | Version | Purpose               |
| ---------- | ------- | --------------------- |
| Python     | 3.9+    | Programming language  |
| FastAPI    | 0.109.0 | Web framework         |
| Uvicorn    | 0.27.0  | ASGI server           |
| MongoDB    | 5.0+    | Database              |
| Motor      | 3.3.2   | Async MongoDB driver  |
| PyMongo    | 4.6.1   | MongoDB Python driver |

**Why FastAPI?**

- High performance (comparable to Node.js)
- Automatic API documentation (Swagger)
- Type hints and validation
- Async/await support
- Easy to learn and use

**Why MongoDB?**

- Flexible schema for resume data
- JSON-like documents
- Easy to scale
- Fast read/write operations
- Good for unstructured data

---

### 4.3 AI & NLP Technologies

| Technology    | Version   | Purpose               |
| ------------- | --------- | --------------------- |
| Google Gemini | 2.0 Flash | AI content generation |
| spaCy         | 3.7.2     | NLP processing        |
| NLTK          | 3.8.1     | Text processing       |
| Scikit-learn  | 1.4.0     | ML algorithms         |
| NumPy         | 1.26.3    | Numerical computing   |

**spaCy Features**:

- Named Entity Recognition (NER)
- Skill extraction
- Entity classification
- Part-of-speech tagging

**Scikit-learn Features**:

- TF-IDF Vectorization
- Cosine Similarity
- Feature extraction
- Data preprocessing

**Google Gemini API**:

- Semantic resume analysis
- Interview question generation
- Answer evaluation
- Career path generation
- Feedback generation

---

### 4.4 Security & Authentication

| Technology  | Version | Purpose           |
| ----------- | ------- | ----------------- |
| python-jose | 3.3.0   | JWT tokens        |
| passlib     | 1.7.4   | Password hashing  |
| bcrypt      | 4.1.2   | Hashing algorithm |

**Security Features**:

- JWT-based authentication
- Bcrypt password hashing
- Token expiration (7 days)
- CORS protection
- Input validation
- File type validation

---

### 4.5 Document Processing

| Technology  | Version | Purpose               |
| ----------- | ------- | --------------------- |
| PyPDF2      | 3.0.1   | PDF reading           |
| python-docx | 1.1.0   | DOCX reading          |
| FPDF2       | 2.7.8   | PDF generation        |
| ReportLab   | 4.0.9   | Advanced PDF features |

---

### 4.6 Development Tools

| Tool            | Purpose            |
| --------------- | ------------------ |
| VS Code         | Code editor        |
| Git             | Version control    |
| Postman         | API testing        |
| MongoDB Compass | Database GUI       |
| Chrome DevTools | Frontend debugging |

---

## 5. System Architecture

### 5.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      CLIENT LAYER                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │          React Frontend (Port 3000)              │  │
│  │  - 12 Pages (Dashboard, Resume, Interview, etc) │  │
│  │  - Components (Navbar, PrivateRoute)            │  │
│  │  - Context (AuthContext)                        │  │
│  │  - Services (API Client)                        │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                         ↕ HTTPS/REST
┌─────────────────────────────────────────────────────────┐
│                      API LAYER                           │
│  ┌──────────────────────────────────────────────────┐  │
│  │        FastAPI Backend (Port 8000)               │  │
│  │  ┌────────────────────────────────────────────┐ │  │
│  │  │  Routes (7 routers, 30+ endpoints)        │ │  │
│  │  └────────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────────┐ │  │
│  │  │  Services (Business Logic)                 │ │  │
│  │  │  - NLP Service, Resume Service            │ │  │
│  │  │  - Interview Service, Career Path        │ │  │
│  │  └────────────────────────────────────────────┘ │  │
│  │  ┌────────────────────────────────────────────┐ │  │
│  │  │  Utils (Helpers)                          │ │  │
│  │  │  - File Parser, PDF Generator, JWT       │ │  │
│  │  └────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
                         ↕
┌─────────────────────────────────────────────────────────┐
│                   EXTERNAL SERVICES                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   MongoDB    │  │ Gemini API   │  │ File System  │ │
│  │  (Database)  │  │ (AI Engine)  │  │  (Storage)   │ │
│  └──────────────┘  └──────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 5.2 Request Flow

**Example: Resume Upload and Analysis**

```
1. User uploads resume (PDF/DOCX)
   ↓
2. Frontend validates file (type, size)
   ↓
3. Axios POST to /api/resume/upload-analyze
   ↓
4. Backend PrivateRoute validates JWT token
   ↓
5. File Parser extracts text from document
   ↓
6. NLP Service processes text:
   - Clean and tokenize
   - Extract skills using spaCy
   - Extract entities (name, email, etc.)
   ↓
7. ATS Scorer calculates scores:
   - Format score (25%)
   - Keyword match (35%)
   - Section completeness (20%)
   - Skill analysis (20%)
   ↓
8. Job matching using TF-IDF + Cosine Similarity
   ↓
9. (If AI mode) Gemini generates semantic feedback
   ↓
10. Resume data saved to MongoDB
   ↓
11. Response sent to frontend with:
   - ATS score
   - Extracted skills
   - Matched jobs
   - Suggestions
   - AI feedback
   ↓
12. Frontend displays results with visualizations
```

### 5.3 Component Architecture

**Frontend Component Hierarchy**:

```
App
├── AuthContext (Global state)
├── Navbar
└── Routes
    ├── Public Routes
    │   ├── Login
    │   └── Signup
    └── Private Routes (Protected)
        ├── Dashboard
        ├── ResumeAnalyzer
        ├── ResumeBuilder
        ├── MockInterview
        ├── CareerTwin
        ├── CareerPathGenerator
        ├── Jobs
        ├── MyApplications
        ├── RecruiterDashboard
        └── Analytics
```

**Backend Service Architecture**:

```
main.py (FastAPI App)
├── Routers
│   ├── auth_router (/api/auth)
│   ├── resume_router (/api/resume)
│   ├── interview_router (/api/interview)
│   ├── career_twin_router (/api/career-twin)
│   ├── career_path_router (/api/career-path)
│   ├── jobs_router (/api/jobs)
│   ├── recruiter_router (/api/recruiter)
│   └── analytics_router (/api/analytics)
│
├── Services
│   ├── NLPService (Text processing)
│   ├── ResumeService (Resume CRUD)
│   ├── ATSScorer (ATS scoring)
│   ├── InterviewService (Interview logic)
│   ├── CareerTwinService (Career matching)
│   ├── CareerPathService (Path generation)
│   ├── GeminiService (AI integration)
│   └── AuthService (Authentication)
│
├── Models
│   ├── User
│   ├── Resume
│   ├── Job
│   └── Interview
│
├── Utils
│   ├── FileParser (PDF/DOCX)
│   ├── PDFGenerator (Resume PDF)
│   └── JWTUtils (Token handling)
│
└── Database
    └── MongoDB (Connection & queries)
```

---

## 6. Database Design

### 6.1 MongoDB Collections

**1. users**

```json
{
  "_id": ObjectId,
  "name": "string",
  "email": "string (unique)",
  "password_hash": "string (bcrypt)",
  "role": "string (user/recruiter)",
  "profile": {
    "bio": "string",
    "location": "string",
    "phone": "string",
    "linkedin": "string",
    "github": "string"
  },
  "skills": ["string"],
  "interests": ["string"],
  "created_at": ISODate,
  "updated_at": ISODate
}
```

**2. resumes**

```json
{
  "_id": ObjectId,
  "user_id": "string (ref: users._id)",
  "resume_data": {
    "personal_info": {
      "name": "string",
      "email": "string",
      "phone": "string",
      "linkedin": "string",
      "github": "string"
    },
    "professional_summary": "string",
    "education": [
      {
        "institution": "string",
        "degree": "string",
        "field": "string",
        "start_date": "string",
        "end_date": "string",
        "gpa": "string"
      }
    ],
    "experience": [
      {
        "company": "string",
        "position": "string",
        "start_date": "string",
        "end_date": "string",
        "description": ["string"],
        "current": boolean
      }
    ],
    "skills": ["string"],
    "projects": [
      {
        "name": "string",
        "description": "string",
        "technologies": ["string"],
        "link": "string"
      }
    ],
    "certifications": ["string"],
    "areas_of_interest": ["string"]
  },
  "file_path": "string",
  "raw_text": "string",
  "analysis_result": {
    "ats_score": float,
    "keyword_match_score": float,
    "format_score": float,
    "section_completeness": {
      "personal_info": boolean,
      "summary": boolean,
      "education": boolean,
      "experience": boolean,
      "skills": boolean
    },
    "extracted_skills": ["string"],
    "missing_skills": ["string"],
    "weak_sections": ["string"],
    "keyword_gaps": ["string"],
    "suggestions": ["string"],
    "semantic_feedback": "string"
  },
  "template": "string (modern/classic/professional/creative)",
  "created_at": ISODate,
  "updated_at": ISODate,
  "version": int
}
```

**3. jobs**

```json
{
  "_id": ObjectId,
  "recruiter_id": "string (ref: users._id)",
  "title": "string",
  "company": "string",
  "description": "string",
  "required_skills": ["string"],
  "experience_level": "string (Entry/Mid/Senior)",
  "location": "string",
  "job_type": "string (Full-time/Part-time/Contract)",
  "salary_range": "string",
  "posted_at": ISODate,
  "status": "string (active/closed)",
  "applicants_count": int
}
```

**4. applications**

```json
{
  "_id": ObjectId,
  "job_id": "string (ref: jobs._id)",
  "user_id": "string (ref: users._id)",
  "resume_id": "string (ref: resumes._id)",
  "applicant_name": "string",
  "applicant_email": "string",
  "applicant_skills": ["string"],
  "ats_score": float,
  "status": "string (pending/shortlisted/rejected)",
  "applied_at": ISODate,
  "updated_at": ISODate
}
```

**5. interviews**

```json
{
  "_id": ObjectId,
  "user_id": "string (ref: users._id)",
  "role": "string",
  "difficulty": "string (Easy/Medium/Hard)",
  "questions": [
    {
      "question_id": int,
      "question": "string",
      "type": "string (Technical/Behavioral/Situational)",
      "answer": "string",
      "score": float,
      "feedback": "string",
      "strengths": ["string"],
      "weaknesses": ["string"],
      "suggestions": ["string"]
    }
  ],
  "overall_score": float,
  "started_at": ISODate,
  "completed_at": ISODate,
  "status": "string (in_progress/completed)"
}
```

### 6.2 Database Indexes

```javascript
// Users collection
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ role: 1 });

// Resumes collection
db.resumes.createIndex({ user_id: 1 });
db.resumes.createIndex({ created_at: -1 });
db.resumes.createIndex({ "analysis_result.ats_score": -1 });

// Jobs collection
db.jobs.createIndex({ recruiter_id: 1 });
db.jobs.createIndex({ status: 1 });
db.jobs.createIndex({ posted_at: -1 });
db.jobs.createIndex({ required_skills: 1 });

// Applications collection
db.applications.createIndex({ job_id: 1, user_id: 1 }, { unique: true });
db.applications.createIndex({ user_id: 1 });
db.applications.createIndex({ status: 1 });
db.applications.createIndex({ ats_score: -1 });

// Interviews collection
db.interviews.createIndex({ user_id: 1 });
db.interviews.createIndex({ completed_at: -1 });
```

---

## 7. API Documentation

### 7.1 Authentication Routes (/api/auth)

#### POST /api/auth/signup

**Description**: Register a new user

**Request Body**:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePass123!",
  "role": "user" // or "recruiter"
}
```

**Response** (201):

```json
{
  "message": "User created successfully",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  },
  "access_token": "jwt_token",
  "token_type": "bearer"
}
```

#### POST /api/auth/login

**Description**: Authenticate user and get token

**Request Body**:

```json
{
  "email": "john@example.com",
  "password": "SecurePass123!"
}
```

**Response** (200):

```json
{
  "access_token": "jwt_token",
  "token_type": "bearer",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### GET /api/auth/me

**Description**: Get current user profile

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "user",
  "profile": {
    "bio": "Software Engineer",
    "location": "San Francisco, CA"
  },
  "skills": ["Python", "JavaScript", "React"],
  "interests": ["Web Development", "Machine Learning"]
}
```

---

### 7.2 Resume Routes (/api/resume)

#### POST /api/resume/upload-analyze

**Description**: Upload and analyze resume

**Headers**: `Authorization: Bearer jwt_token`

**Request**: Multipart form-data

- `file`: PDF or DOCX file
- `mode`: "standard" or "ai"

**Response** (200):

```json
{
  "resume_id": "resume_id",
  "analysis": {
    "ats_score": 85.5,
    "keyword_match_score": 80.0,
    "format_score": 90.0,
    "section_completeness": {
      "personal_info": true,
      "summary": true,
      "education": true,
      "experience": true,
      "skills": true
    },
    "extracted_skills": ["Python", "JavaScript", "React", "MongoDB"],
    "missing_skills": ["Docker", "AWS"],
    "weak_sections": ["certifications"],
    "suggestions": [
      "Add certifications to boost credibility",
      "Include more quantifiable achievements"
    ],
    "semantic_feedback": "Strong technical background..."
  },
  "matched_jobs": [
    {
      "job_id": "job_id",
      "title": "Full Stack Developer",
      "company": "Tech Corp",
      "match_score": 92.5,
      "matched_skills": ["Python", "JavaScript", "React"],
      "missing_skills": ["Docker"]
    }
  ]
}
```

#### POST /api/resume/create

**Description**: Create resume from form data

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**:

```json
{
  "personal_info": {
    /* ... */
  },
  "professional_summary": "...",
  "education": [
    /* ... */
  ],
  "experience": [
    /* ... */
  ],
  "skills": ["Python", "JavaScript"],
  "projects": [
    /* ... */
  ],
  "certifications": ["AWS Certified"],
  "areas_of_interest": ["Web Development"],
  "template": "modern"
}
```

**Response** (201):

```json
{
  "message": "Resume created successfully",
  "resume_id": "resume_id",
  "pdf_url": "/uploads/generated/resume_id.pdf"
}
```

#### GET /api/resume/my-resumes

**Description**: Get all user resumes

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "resumes": [
    {
      "id": "resume_id",
      "template": "modern",
      "ats_score": 85.5,
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ]
}
```

#### GET /api/resume/{resume_id}

**Description**: Get specific resume details

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200): Returns full resume object

#### PUT /api/resume/{resume_id}

**Description**: Update resume

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**: Same as create

**Response** (200): Updated resume object

#### DELETE /api/resume/{resume_id}

**Description**: Delete resume

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "message": "Resume deleted successfully"
}
```

#### POST /api/resume/match-jobs/{resume_id}

**Description**: Match resume with jobs

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "matches": [
    {
      "job_id": "job_id",
      "title": "Software Engineer",
      "company": "Tech Corp",
      "match_percentage": 92.5,
      "matched_skills": ["Python", "JavaScript"],
      "missing_skills": ["Docker"]
    }
  ]
}
```

---

### 7.3 Interview Routes (/api/interview)

#### POST /api/interview/start

**Description**: Start new interview session

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**:

```json
{
  "role": "Software Engineer",
  "difficulty": "Medium"
}
```

**Response** (201):

```json
{
  "interview_id": "interview_id",
  "question": {
    "question_id": 1,
    "question": "Explain the concept of closures in JavaScript.",
    "type": "Technical"
  }
}
```

#### POST /api/interview/{interview_id}/answer

**Description**: Submit answer and get next question

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**:

```json
{
  "question_id": 1,
  "answer": "A closure is a function that has access to variables in its outer scope..."
}
```

**Response** (200):

```json
{
  "evaluation": {
    "score": 85,
    "feedback": "Good explanation of closures...",
    "strengths": ["Clear definition", "Good examples"],
    "weaknesses": ["Could mention use cases"],
    "suggestions": ["Discuss practical applications"]
  },
  "next_question": {
    "question_id": 2,
    "question": "What is the difference between TCP and UDP?",
    "type": "Technical"
  }
}
```

#### GET /api/interview/{interview_id}

**Description**: Get interview details

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200): Full interview object with all Q&A

#### GET /api/interview/history

**Description**: Get user's interview history

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "interviews": [
    {
      "id": "interview_id",
      "role": "Software Engineer",
      "difficulty": "Medium",
      "overall_score": 82.5,
      "completed_at": "2024-01-15T11:00:00Z",
      "questions_count": 5
    }
  ]
}
```

---

### 7.4 Career Routes

#### POST /api/career-twin/find-match

**Description**: Find matching career profiles

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**:

```json
{
  "skills": ["Python", "Machine Learning", "TensorFlow"],
  "interests": ["Data Science", "AI"]
}
```

**Response** (200):

```json
{
  "matches": [
    {
      "title": "Machine Learning Engineer",
      "match_percentage": 92.5,
      "matched_skills": ["Python", "Machine Learning", "TensorFlow"],
      "missing_skills": ["PyTorch", "Docker"],
      "salary_range": "$100k-$150k",
      "experience_level": "Mid"
    }
  ],
  "learning_roadmap": {
    "skills_to_learn": ["PyTorch", "Docker", "Kubernetes"],
    "resources": ["Course 1", "Book 1"],
    "estimated_time": "6-8 months"
  }
}
```

#### POST /api/career-path/generate

**Description**: Generate career path roadmap

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**:

```json
{
  "target_role": "Data Scientist",
  "current_skills": ["Python", "SQL"],
  "experience_level": "Entry"
}
```

**Response** (200):

```json
{
  "career_path": {
    "role": "Data Scientist",
    "time_to_proficiency": "12-18 months",
    "salary_ranges": {
      "entry": "$70k-$90k",
      "mid": "$90k-$130k",
      "senior": "$130k-$180k"
    },
    "phases": [
      {
        "phase": "Foundation",
        "duration": "3-4 months",
        "skills": ["Statistics", "Pandas", "NumPy"],
        "projects": ["Data Analysis Project"]
      }
    ],
    "certifications": ["Google Data Analytics"],
    "resources": ["Course 1", "Book 1"],
    "target_companies": ["Google", "Facebook", "Amazon"]
  }
}
```

---

### 7.5 Job Routes (/api/jobs)

#### GET /api/jobs/

**Description**: Get all active jobs

**Query Parameters**:

- `experience_level`: Filter by level
- `search`: Search by keywords
- `skip`: Pagination offset
- `limit`: Results per page

**Response** (200):

```json
{
  "jobs": [
    {
      "id": "job_id",
      "title": "Full Stack Developer",
      "company": "Tech Corp",
      "description": "...",
      "required_skills": ["JavaScript", "React", "Node.js"],
      "experience_level": "Mid",
      "location": "Remote",
      "job_type": "Full-time",
      "salary_range": "$80k-$120k",
      "posted_at": "2024-01-15T09:00:00Z",
      "applicants_count": 25
    }
  ],
  "total": 100
}
```

#### GET /api/jobs/{job_id}

**Description**: Get job details

**Response** (200): Full job object

#### POST /api/jobs/{job_id}/apply

**Description**: Apply with existing resume

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**:

```json
{
  "resume_id": "resume_id"
}
```

**Response** (201):

```json
{
  "message": "Application submitted successfully",
  "application_id": "application_id",
  "ats_score": 85.5
}
```

#### POST /api/jobs/{job_id}/apply-with-upload

**Description**: Apply with new resume upload

**Headers**: `Authorization: Bearer jwt_token`

**Request**: Multipart form-data

- `file`: Resume file (PDF/DOCX)

**Response** (201): Same as apply

#### GET /api/jobs/my/applications

**Description**: Get user's applications

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "applications": [
    {
      "id": "application_id",
      "job": {
        "title": "Software Engineer",
        "company": "Tech Corp"
      },
      "ats_score": 85.5,
      "status": "pending",
      "applied_at": "2024-01-15T10:00:00Z"
    }
  ]
}
```

---

### 7.6 Recruiter Routes (/api/recruiter)

#### POST /api/recruiter/jobs

**Description**: Post new job

**Headers**: `Authorization: Bearer jwt_token` (recruiter role)

**Request Body**:

```json
{
  "title": "Senior Software Engineer",
  "company": "Tech Corp",
  "description": "...",
  "required_skills": ["Python", "Django", "PostgreSQL"],
  "experience_level": "Senior",
  "location": "San Francisco, CA",
  "job_type": "Full-time",
  "salary_range": "$120k-$180k"
}
```

**Response** (201):

```json
{
  "message": "Job posted successfully",
  "job_id": "job_id"
}
```

#### GET /api/recruiter/jobs

**Description**: Get recruiter's jobs

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200): List of recruiter's jobs

#### PUT /api/recruiter/jobs/{job_id}

**Description**: Update job posting

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**: Same as create

**Response** (200): Updated job

#### DELETE /api/recruiter/jobs/{job_id}

**Description**: Delete job posting

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "message": "Job deleted successfully"
}
```

#### GET /api/recruiter/jobs/{job_id}/applicants

**Description**: Get applicants for a job

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "applicants": [
    {
      "application_id": "app_id",
      "applicant_name": "John Doe",
      "applicant_email": "john@example.com",
      "skills": ["Python", "JavaScript"],
      "ats_score": 85.5,
      "status": "pending",
      "applied_at": "2024-01-15T10:00:00Z",
      "resume_data": {
        "professional_summary": "...",
        "experience": [
          /* ... */
        ],
        "education": [
          /* ... */
        ]
      }
    }
  ],
  "stats": {
    "total": 50,
    "pending": 30,
    "shortlisted": 15,
    "rejected": 5
  }
}
```

#### PUT /api/recruiter/applications/{application_id}

**Description**: Update application status

**Headers**: `Authorization: Bearer jwt_token`

**Request Body**:

```json
{
  "status": "shortlisted" // or "rejected"
}
```

**Response** (200):

```json
{
  "message": "Application status updated",
  "new_status": "shortlisted"
}
```

---

### 7.7 Analytics Routes (/api/analytics)

#### GET /api/analytics/resume-trends

**Description**: Get ATS score trends

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "trends": [
    {
      "date": "2024-01-15",
      "ats_score": 75.5
    },
    {
      "date": "2024-01-20",
      "ats_score": 82.0
    }
  ]
}
```

#### GET /api/analytics/skill-distribution

**Description**: Get skill analytics

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "skills": [
    { "name": "Python", "count": 5 },
    { "name": "JavaScript", "count": 4 },
    { "name": "React", "count": 3 }
  ]
}
```

#### GET /api/analytics/interview-performance

**Description**: Get interview analytics

**Headers**: `Authorization: Bearer jwt_token`

**Response** (200):

```json
{
  "performance": [
    {
      "role": "Software Engineer",
      "average_score": 82.5,
      "interviews_count": 3
    }
  ]
}
```

---

## 8. Frontend Pages

### 8.1 Authentication Pages

#### Login Page (`/login`)

**Purpose**: User authentication

**Features**:

- Email/password login
- Input validation
- Error handling
- Remember me option
- Forgot password link
- Redirect to dashboard on success

**UI Components**:

- Login form
- Submit button
- Link to signup
- Error messages

---

#### Signup Page (`/signup`)

**Purpose**: New user registration

**Features**:

- Name, email, password inputs
- Role selection (User/Recruiter)
- Password strength indicator
- Terms acceptance
- Auto-login after signup

**Validation**:

- Email format
- Password strength (min 8 chars)
- Matching password confirmation
- Unique email check

---

### 8.2 Dashboard (`/dashboard`)

**Purpose**: Main landing page after login

**Features**:

- Welcome message with user name
- Quick stats cards:
  - Total resumes
  - ATS score average
  - Applications count
  - Interview sessions
- Recent activity feed
- Quick action buttons
- Navigation to all features

**Layout**:

```
┌─────────────────────────────────────────────────┐
│              Welcome, John Doe!                  │
├─────────────┬─────────────┬─────────────────────┤
│  Resumes: 5 │ ATS: 82.5   │ Applications: 12    │
├─────────────┴─────────────┴─────────────────────┤
│  Recent Activity:                               │
│  - Applied to Software Engineer at Tech Corp    │
│  - Completed Mock Interview (Score: 85)        │
│  - Uploaded new resume                         │
├────────────────────────────────────────────────┤
│  Quick Actions:                                 │
│  [Analyze Resume] [Build Resume] [Find Jobs]   │
└────────────────────────────────────────────────┘
```

---

### 8.3 Resume Analyzer (`/resume-analyzer`)

**Purpose**: Upload and analyze resumes

**Features**:

- File upload (drag & drop or click)
- File type validation
- Analysis mode selection (Standard/AI)
- Progress indicator
- Results dashboard:
  - ATS score gauge
  - Score breakdown
  - Skills grid
  - Matched jobs
  - Suggestions list
  - AI feedback (if AI mode)

**User Flow**:

1. Upload resume file
2. Select analysis mode
3. Click "Analyze"
4. View loading state
5. See comprehensive results
6. Review matched jobs
7. Read suggestions
8. Download detailed report

**Results Display**:

```
┌──────────────────────────────────────────┐
│         ATS Score: 85/100                │
│    [=========-----] (Circular gauge)     │
├──────────────────────────────────────────┤
│  Format: 90  | Keywords: 80             │
│  Sections: 85 | Skills: 85              │
├──────────────────────────────────────────┤
│  Extracted Skills:                       │
│  [Python] [JavaScript] [React] [Node.js]│
├──────────────────────────────────────────┤
│  Missing Skills:                         │
│  [Docker] [AWS] [Kubernetes]            │
├──────────────────────────────────────────┤
│  Top Matching Jobs:                      │
│  1. Full Stack Developer - 92% match    │
│  2. Software Engineer - 88% match       │
├──────────────────────────────────────────┤
│  Suggestions:                            │
│  • Add certifications section           │
│  • Quantify achievements                │
│  • Include Docker experience            │
└──────────────────────────────────────────┘
```

---

### 8.4 Resume Builder (`/resume-builder`)

**Purpose**: Create professional resumes

**Features**:

- Multi-section form
- Add/remove dynamic entries
- Skill tag input
- Template preview
- Real-time validation
- Save draft
- Generate PDF
- Download resume

**Form Sections**:

1. **Personal Information**:
   - Name, Email, Phone
   - LinkedIn, GitHub URLs
2. **Professional Summary**:
   - Rich text area
   - Character count
3. **Education**:
   - Institution, Degree, Field
   - Start/End dates, GPA
   - Add multiple entries
4. **Work Experience**:
   - Company, Position
   - Duration
   - Achievements (bullet points)
   - Current job checkbox
5. **Skills**:
   - Tag-based input
   - Autocomplete suggestions
   - Remove tags
6. **Projects**:
   - Name, Description
   - Technologies used
   - Project link
7. **Certifications**:
   - List of certifications
8. **Areas of Interest**:
   - Career interests

**Template Selection**:

- Modern
- Classic
- Professional
- Creative

**Actions**:

- Save Draft
- Preview
- Generate PDF
- Download
- Reset Form

---

### 8.5 Mock Interview (`/mock-interview`)

**Purpose**: Practice interviews with AI

**Features**:

- Role selection dropdown
- Difficulty level buttons
- Question display
- Answer textarea
- Submit button
- Timer (optional)
- Question counter
- Feedback display
- Score display
- Next question button
- End interview

**Interview Flow**:

```
Start Interview
  ↓
Select Role → Choose Difficulty
  ↓
Question 1 Appears
  ↓
Type Answer → Submit
  ↓
View Feedback & Score
  ↓
Next Question (or End)
  ↓
Final Report with Overall Score
```

**Feedback Display**:

```
┌──────────────────────────────────────┐
│  Question 1 of 5                     │
│  Score: 85/100                       │
├──────────────────────────────────────┤
│  Feedback:                           │
│  Good explanation of the concept.    │
│  You covered the main points well.   │
├──────────────────────────────────────┤
│  Strengths:                          │
│  • Clear and concise                 │
│  • Good examples                     │
├──────────────────────────────────────┤
│  Areas to Improve:                   │
│  • Add more technical depth          │
│  • Mention edge cases                │
├──────────────────────────────────────┤
│  [Next Question]                     │
└──────────────────────────────────────┘
```

---

### 8.6 Career Twin (`/career-twin`)

**Purpose**: Find matching career paths

**Features**:

- Quick skill selection (18 skills)
- Quick interest selection (9 interests)
- Custom skill/interest input
- Visual selection feedback
- Find match button
- Match results display
- Learning roadmap
- Missing skills

**UI Layout**:

```
┌────────────────────────────────────────┐
│  Select Your Skills:                   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ │
│  │ Python  │ │   JS    │ │  React  │ │
│  │   ✓     │ │   ✓     │ │         │ │
│  └─────────┘ └─────────┘ └─────────┘ │
│  (18 skill buttons)                    │
├────────────────────────────────────────┤
│  Select Your Interests:                │
│  [Web Dev ✓] [Data Science] [AI ✓]   │
│  (9 interest buttons)                  │
├────────────────────────────────────────┤
│  [Find Career Twin]                    │
├────────────────────────────────────────┤
│  Top Matches:                          │
│  1. Full Stack Developer - 92% match   │
│     Missing: [Docker, AWS]            │
│  2. Software Engineer - 88% match     │
└────────────────────────────────────────┘
```

---

### 8.7 Career Path Generator (`/career-path`)

**Purpose**: Generate personalized career roadmaps

**Features**:

- Role selection dropdown (12+ roles)
- Current skills textarea
- Experience level selection
- Generate button
- Loading state
- Comprehensive roadmap display
- Print/save roadmap

**Generated Roadmap Sections**:

1. Time to Proficiency
2. Salary Progression
3. Learning Phases
4. Skills per Phase
5. Portfolio Projects
6. Recommended Resources
7. Certifications
8. Networking Tips
9. Interview Prep
10. Career Growth Path
11. Target Companies

**Display Example**:

```
┌────────────────────────────────────────┐
│  Career Path: Data Scientist           │
│  Time: 12-18 months                    │
├────────────────────────────────────────┤
│  Salary Progression:                   │
│  Entry: $70k-$90k                      │
│  Mid: $90k-$130k                       │
│  Senior: $130k-$180k                   │
├────────────────────────────────────────┤
│  Phase 1: Foundation (3-4 months)      │
│  Skills: Statistics, Pandas, NumPy     │
│  Projects: Data Analysis Dashboard     │
├────────────────────────────────────────┤
│  Phase 2: Machine Learning (4-5 months)│
│  Skills: Scikit-learn, ML Algorithms   │
│  Projects: Predictive Model            │
├────────────────────────────────────────┤
│  Certifications:                       │
│  • Google Data Analytics               │
│  • AWS Machine Learning                │
└────────────────────────────────────────┘
```

---

### 8.8 Jobs Page (`/jobs`)

**Purpose**: Browse and apply for jobs

**Features**:

- Job listings grid/list
- Search bar
- Filters (experience, location, type)
- Sort options
- Job card preview
- Detailed job view
- Apply modal
- Resume selection
- Upload new resume option

**Job Card**:

```
┌─────────────────────────────────────┐
│  Software Engineer                  │
│  Tech Corp · Remote                 │
│  $80k-$120k · Full-time            │
├─────────────────────────────────────┤
│  Required: Python, JavaScript, SQL  │
│  Mid-level · 25 applicants         │
├─────────────────────────────────────┤
│  Your Match: 92% ●●●●●●●●●○        │
│  [View Details] [Quick Apply]       │
└─────────────────────────────────────┘
```

**Apply Modal**:

```
┌─────────────────────────────────────┐
│  Apply for Software Engineer        │
├─────────────────────────────────────┤
│  Select Resume:                     │
│  ○ Resume 1 (ATS: 85)              │
│  ● Resume 2 (ATS: 92) ← Recommended│
│  ○ Upload New Resume               │
├─────────────────────────────────────┤
│  [Cancel] [Submit Application]      │
└─────────────────────────────────────┘
```

---

### 8.9 My Applications (`/my-applications`)

**Purpose**: Track application status

**Features**:

- All applications list
- Status filter tabs
- Status badges
- Application details
- Timeline view
- Withdraw option (pending only)

**Status Breakdown**:

- Pending (Yellow)
- Shortlisted (Green)
- Rejected (Red)

**Application Card**:

```
┌─────────────────────────────────────┐
│  Software Engineer                  │
│  Tech Corp                          │
│  Status: ⏳ Pending                 │
│  ATS Score: 92/100                  │
│  Applied: Jan 15, 2024             │
├─────────────────────────────────────┤
│  [View Job] [View Resume]           │
└─────────────────────────────────────┘
```

---

### 8.10 Recruiter Dashboard (`/recruiter`)

**Purpose**: Manage jobs and applicants

**Features**:

- Three-panel layout
- Post new job button
- Job listings (left panel)
- Applicants list (middle panel)
- Detailed profile (right panel)
- Shortlist/Reject actions
- Stats dashboard

**Layout**:

```
┌─────────┬─────────────┬──────────────┐
│ Your    │ Applicants  │  Profile     │
│ Jobs    │            │              │
│         │             │              │
│ ● Job 1 │ □ John Doe  │ Name: John   │
│   Job 2 │   ATS: 92   │ Email: j@e   │
│   Job 3 │             │ ATS: 92/100  │
│         │ □ Jane      │ Skills: ...  │
│ [Post]  │   ATS: 88   │ Experience   │
│         │             │ [✓] [✗]      │
└─────────┴─────────────┴──────────────┘
```

**Stats**:

- Total jobs posted
- Total applicants
- Pending reviews
- Shortlisted candidates

**Applicant Profile**:

- Full name
- Email address
- Phone (if available)
- ATS score with bar
- All skills
- Professional summary
- Work experience
- Education
- Application date
- Action buttons

---

### 8.11 Analytics Page (`/analytics`)

**Purpose**: Visualize career progress

**Features**:

- ATS score trend chart
- Skill distribution pie chart
- Interview performance bar chart
- Application status donut chart
- Resume history table
- Export reports

**Charts**:

1. **Line Chart**: ATS Score Trends
   - X-axis: Date
   - Y-axis: Score (0-100)
   - Shows improvement over time

2. **Pie Chart**: Skill Distribution
   - Technical vs Soft skills
   - Skill categories
   - Skill proficiency

3. **Bar Chart**: Interview Performance
   - X-axis: Role
   - Y-axis: Average Score
   - Number of interviews

4. **Donut Chart**: Application Status
   - Pending percentage
   - Shortlisted percentage
   - Rejected percentage

**Key Metrics**:

- Total resumes
- Average ATS score
- Highest ATS score
- Total applications
- Success rate
- Total interviews
- Average interview score

---

## 9. AI Integration

### 9.1 Google Gemini API

**Model**: gemini-2.0-flash-exp

**Use Cases**:

1. Resume semantic analysis
2. Interview question generation
3. Answer evaluation
4. Career path generation
5. Learning roadmap creation

**Configuration**:

```python
import google.generativeai as genai
genai.configure(api_key=settings.GEMINI_API_KEY)

model = genai.GenerativeModel('gemini-2.0-flash-exp')
```

**Safety Settings**:

```python
safety_settings = [
    {
        "category": "HARM_CATEGORY_HARASSMENT",
        "threshold": "BLOCK_MEDIUM_AND_ABOVE"
    },
    {
        "category": "HARM_CATEGORY_HATE_SPEECH",
        "threshold": "BLOCK_MEDIUM_AND_ABOVE"
    }
]
```

---

### 9.2 Resume Analysis Prompts

**Standard Analysis**:

```python
prompt = f"""Analyze this resume and provide semantic feedback:

Resume Text:
{resume_text}

Job Role: {target_role}

Provide:
1. Overall impression (2-3 sentences)
2. Key strengths (bullet points)
3. Areas for improvement (bullet points)
4. Specific suggestions for ATS optimization
5. Recommended sections to add/enhance
"""
```

**Response Format**:

```
Overall Impression:
Strong technical background with diverse experience in full-stack development. The resume demonstrates proficiency in modern technologies and good project variety.

Strengths:
• Clear technical skill listing
• Quantified achievements
• Relevant project experience

Areas for Improvement:
• Add certifications section
• Include more metrics in experience descriptions
• Add a professional summary

Suggestions:
1. Lead with impact: Start each bullet with action verbs
2. Add certifications like AWS or Google Cloud
3. Include links to live projects
```

---

### 9.3 Interview Question Generation

**Prompt Template**:

```python
prompt = f"""Generate a {difficulty} level {question_type} interview question for a {role} position.

Requirements:
- Relevant to {role} responsibilities
- Appropriate difficulty for {difficulty} level
- Type: {question_type}
- Not repeated from previous questions: {previous_questions}

Also provide:
- Expected key points in a good answer
- Evaluation criteria
"""
```

**Question Types**:

1. **Technical**: Code, algorithms, system design
2. **Behavioral**: Past experiences, teamwork
3. **Situational**: Hypothetical scenarios

**Difficulty Levels**:

- **Easy**: Basic concepts, simple problems
- **Medium**: Intermediate concepts, moderate complexity
- **Hard**: Advanced topics, complex scenarios

---

### 9.4 Answer Evaluation

**Prompt Template**:

```python
prompt = f"""Evaluate this interview answer:

Question: {question}
Expected Key Points: {expected_points}
Candidate Answer: {answer}

Provide:
1. Score (0-100)
2. Strengths (3-5 points)
3. Weaknesses (3-5 points)
4. Specific improvement suggestions
5. Missing key points
6. Overall feedback (2-3 sentences)

Format the response as JSON.
"""
```

**Evaluation Criteria**:

- **Correctness** (40%): Technical accuracy
- **Completeness** (30%): Coverage of key points
- **Clarity** (20%): Communication quality
- **Depth** (10%): Level of understanding

---

### 9.5 Career Path Generation

**Prompt Template**:

```python
prompt = f"""Create a comprehensive career roadmap for:

Target Role: {target_role}
Current Skills: {current_skills}
Experience Level: {experience_level}

Generate a detailed career path including:

1. Time to Proficiency: Realistic timeline in months
2. Salary Progression: Entry, Mid, Senior level ranges
3. Learning Phases: 3-5 phases with:
   - Phase name
   - Duration
   - Skills to learn
   - Practice projects
4. Certifications: Industry-recognized certifications
5. Resources: Courses, books, tutorials
6. Portfolio Projects: 5-7 project ideas with descriptions
7. Networking: Community engagement strategies
8. Interview Preparation: Role-specific prep guide
9. Career Growth: Job title progression path
10. Target Companies: Companies hiring for this role

Make it actionable, specific, and realistic.
"""
```

---

## 10. Algorithms & Methodologies

### 10.1 ATS Scoring Algorithm

**Components**:

1. **Format Score (25%)**:

```python
def calculate_format_score(text):
    score = 100

    # Length check (500-2000 words optimal)
    word_count = len(text.split())
    if word_count < 500:
        score -= 20
    elif word_count > 2000:
        score -= 10

    # Section headers
    required_sections = ['education', 'experience', 'skills']
    for section in required_sections:
        if section not in text.lower():
            score -= 10

    # Contact information
    if not re.search(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', text):
        score -= 15
    if not re.search(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text):
        score -= 10

    return max(0, score)
```

2. **Keyword Match Score (35%)**:

```python
def calculate_keyword_match(resume_text, job_description):
    # Extract keywords from job description
    job_keywords = extract_keywords(job_description)

    # Count matches in resume
    matches = 0
    for keyword in job_keywords:
        if keyword.lower() in resume_text.lower():
            matches += 1

    # Calculate percentage
    score = (matches / len(job_keywords)) * 100
    return score
```

3. **Section Completeness (20%)**:

```python
def calculate_section_completeness(resume_data):
    required_sections = {
        'personal_info': 0,
        'summary': 0,
        'education': 0,
        'experience': 0,
        'skills': 0
    }

    total_sections = len(required_sections)
    completed_sections = 0

    if resume_data.get('personal_info'):
        required_sections['personal_info'] = 1
        completed_sections += 1

    if resume_data.get('professional_summary'):
        required_sections['summary'] = 1
        completed_sections += 1

    if resume_data.get('education') and len(resume_data['education']) > 0:
        required_sections['education'] = 1
        completed_sections += 1

    if resume_data.get('experience') and len(resume_data['experience']) > 0:
        required_sections['experience'] = 1
        completed_sections += 1

    if resume_data.get('skills') and len(resume_data['skills']) > 0:
        required_sections['skills'] = 1
        completed_sections += 1

    score = (completed_sections / total_sections) * 100
    return score, required_sections
```

4. **Skill Score (20%)**:

```python
def calculate_skill_score(extracted_skills, job_required_skills):
    if not job_required_skills:
        return 100

    matched_skills = set(extracted_skills) & set(job_required_skills)
    score = (len(matched_skills) / len(job_required_skills)) * 100

    return score
```

**Final ATS Score**:

```python
ats_score = (
    format_score * 0.25 +
    keyword_match_score * 0.35 +
    section_completeness_score * 0.20 +
    skill_score * 0.20
)
```

---

### 10.2 TF-IDF + Cosine Similarity

**TF-IDF (Term Frequency-Inverse Document Frequency)**:

```python
from sklearn.feature_extraction.text import TfidfVectorizer

def calculate_tfidf_similarity(text1, text2):
    # Create TF-IDF vectorizer
    vectorizer = TfidfVectorizer(
        max_features=1000,
        ngram_range=(1, 2),  # Unigrams and bigrams
        stop_words='english'
    )

    # Fit and transform documents
    tfidf_matrix = vectorizer.fit_transform([text1, text2])

    # Calculate cosine similarity
    from sklearn.metrics.pairwise import cosine_similarity
    similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]

    return similarity * 100  # Convert to percentage
```

**How it works**:

1. **TF (Term Frequency)**:
   - Measures how often a term appears in a document
   - Formula: `TF = (Number of times term appears) / (Total terms in document)`

2. **IDF (Inverse Document Frequency)**:
   - Measures how important a term is across all documents
   - Formula: `IDF = log(Total documents / Documents containing term)`

3. **TF-IDF Score**:
   - Formula: `TF-IDF = TF × IDF`
   - Higher score = more important term

4. **Cosine Similarity**:
   - Measures angle between two vectors
   - Formula: `cosine(θ) = (A · B) / (||A|| × ||B||)`
   - Range: 0 (no similarity) to 1 (identical)

**Use Cases in ORBIT**:

- Resume-Job matching
- Career profile matching
- Skill similarity calculation
- Job recommendations

---

### 10.3 Skill Extraction with spaCy

**spaCy NER (Named Entity Recognition)**:

```python
import spacy

# Load spaCy model
nlp = spacy.load("en_core_web_sm")

def extract_skills(text):
    # Process text
    doc = nlp(text)

    # Extract entities
    extracted_skills = []
    for ent in doc.ents:
        if ent.label_ in ["ORG", "PRODUCT", "GPE"]:
            # Check if it's a known skill
            if is_skill(ent.text):
                extracted_skills.append(ent.text)

    # Also check against skills database
    skills_db = load_skills_database()
    for skill in skills_db:
        if skill.lower() in text.lower():
            extracted_skills.append(skill)

    # Remove duplicates
    return list(set(extracted_skills))
```

**Skills Database Structure**:

```json
{
  "Software Engineer": {
    "technical_skills": ["Python", "Java", "C++", "JavaScript"],
    "frameworks": ["React", "Django", "Spring", "Node.js"],
    "tools": ["Git", "Docker", "Jenkins", "AWS"],
    "soft_skills": ["Problem Solving", "Team Collaboration"]
  },
  "Data Scientist": {
    "technical_skills": ["Python", "R", "SQL", "Statistics"],
    "frameworks": ["TensorFlow", "PyTorch", "Scikit-learn"],
    "tools": ["Jupyter", "Pandas", "NumPy"],
    "soft_skills": ["Analytical Thinking", "Communication"]
  }
}
```

---

### 10.4 Career Matching Algorithm

**Cosine Similarity-Based Matching**:

```python
def find_career_twin(user_skills, user_interests, career_profiles):
    matches = []

    for profile in career_profiles:
        # Skills matching
        user_skill_set = set(s.lower() for s in user_skills)
        profile_skill_set = set(s.lower() for s in profile['skills'])

        # Calculate Jaccard similarity for skills
        intersection = user_skill_set & profile_skill_set
        union = user_skill_set | profile_skill_set
        skill_similarity = len(intersection) / len(union) if union else 0

        # Interests matching
        user_interest_set = set(i.lower() for i in user_interests)
        profile_interest_set = set(i.lower() for i in profile['interests'])

        # Calculate Jaccard similarity for interests
        interest_intersection = user_interest_set & profile_interest_set
        interest_union = user_interest_set | profile_interest_set
        interest_similarity = len(interest_intersection) / len(interest_union) if interest_union else 0

        # Weighted average (70% skills, 30% interests)
        overall_match = (skill_similarity * 0.7 + interest_similarity * 0.3) * 100

        # Missing skills
        missing_skills = profile_skill_set - user_skill_set
        matched_skills = list(intersection)

        matches.append({
            'profile': profile,
            'match_percentage': overall_match,
            'matched_skills': matched_skills,
            'missing_skills': list(missing_skills)
        })

    # Sort by match percentage
    matches.sort(key=lambda x: x['match_percentage'], reverse=True)

    return matches[:5]  # Top 5 matches
```

---

## 11. Security Implementation

### 11.1 Authentication

**JWT (JSON Web Tokens)**:

```python
from datetime import datetime, timedelta
from jose import JWTError, jwt

SECRET_KEY = "your-secret-key"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 10080  # 7 days

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(token: str):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            return None
        return email
    except JWTError:
        return None
```

**Password Hashing**:

```python
from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)
```

---

### 11.2 Authorization

**Role-Based Access Control (RBAC)**:

```python
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

security = HTTPBearer()

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    email = verify_token(token)

    if not email:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials"
        )

    user = await get_user_by_email(email)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    return user

async def require_recruiter(current_user: dict = Depends(get_current_user)):
    if current_user['role'] != 'recruiter':
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Recruiter access required"
        )
    return current_user
```

---

### 11.3 Input Validation

**Pydantic Models**:

```python
from pydantic import BaseModel, EmailStr, Field, validator

class UserSignup(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=100)
    role: str = Field(default="user")

    @validator('password')
    def validate_password(cls, v):
        if not any(char.isdigit() for char in v):
            raise ValueError('Password must contain at least one digit')
        if not any(char.isupper() for char in v):
            raise ValueError('Password must contain at least one uppercase letter')
        return v

    @validator('role')
    def validate_role(cls, v):
        if v not in ['user', 'recruiter']:
            raise ValueError('Role must be either "user" or "recruiter"')
        return v
```

---

### 11.4 File Upload Security

**File Validation**:

```python
from fastapi import UploadFile, HTTPException
import magic  # python-magic

ALLOWED_EXTENSIONS = {'pdf', 'docx'}
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB

async def validate_file(file: UploadFile):
    # Check file extension
    file_ext = file.filename.split('.')[-1].lower()
    if file_ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=f"File type not allowed. Allowed types: {ALLOWED_EXTENSIONS}"
        )

    # Check file size
    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Max size: {MAX_FILE_SIZE / 1024 / 1024}MB"
        )

    # Check actual file type (not just extension)
    mime = magic.Magic(mime=True)
    file_type = mime.from_buffer(contents)

    allowed_mimes = {
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    }

    if file_type not in allowed_mimes:
        raise HTTPException(
            status_code=400,
            detail="Invalid file type"
        )

    # Reset file pointer
    await file.seek(0)
    return True
```

---

### 11.5 CORS Configuration

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    max_age=3600
)
```

---

## 12. Setup & Installation

### 12.1 Prerequisites

**Required Software**:

- Python 3.9 or higher
- Node.js 16 or higher
- MongoDB 5.0 or higher
- Git

**API Keys**:

- Google Gemini API Key (get from Google AI Studio)

---

### 12.2 Backend Setup

**Step 1: Clone Repository**

```bash
git clone <repository-url>
cd orbit-platform
```

**Step 2: Create Virtual Environment**

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

**Step 3: Install Dependencies**

```bash
pip install -r requirements.txt
```

**Step 4: Download spaCy Model**

```bash
python -m spacy download en_core_web_sm
```

**Step 5: Download NLTK Data**

```bash
python -c "import nltk; nltk.download('punkt'); nltk.download('stopwords')"
```

**Step 6: Configure Environment**

```bash
# Create .env file
copy .env.example .env  # Windows
cp .env.example .env    # macOS/Linux

# Edit .env file with your settings
MONGODB_URL=mongodb://localhost:27017
DATABASE_NAME=orbit_db
SECRET_KEY=your-secret-key-here
GEMINI_API_KEY=your-gemini-api-key-here
```

**Step 7: Start MongoDB**

```bash
# Windows (if MongoDB is installed as service)
net start MongoDB

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Step 8: Run Backend**

```bash
uvicorn app.main:app --reload --port 8000
```

Backend will be available at: http://localhost:8000
API Documentation: http://localhost:8000/docs

---

### 12.3 Frontend Setup

**Step 1: Navigate to Frontend**

```bash
cd frontend
```

**Step 2: Install Dependencies**

```bash
npm install
```

**Step 3: Configure Environment**

```bash
# Create .env file
copy .env.example .env  # Windows
cp .env.example .env    # macOS/Linux

# Edit .env file
REACT_APP_API_URL=http://localhost:8000/api
```

**Step 4: Start Frontend**

```bash
npm start
```

Frontend will be available at: http://localhost:3000

---

### 12.4 Quick Start with Batch Files (Windows)

**Option 1: Use INSTALL_SIMPLE.bat**

```bash
INSTALL_SIMPLE.bat
```

This will:

- Install backend dependencies
- Install frontend dependencies
- Download required models

**Option 2: Use START_HERE.bat**

```bash
START_HERE.bat
```

This will:

- Start MongoDB
- Start backend server
- Start frontend server

---

## 13. System Requirements

### 13.1 Minimum Requirements

**Hardware**:

- Processor: Dual-core 2.0 GHz
- RAM: 4 GB
- Storage: 5 GB free space
- Internet: Stable connection for AI features

**Software**:

- OS: Windows 10, macOS 10.15, or Linux
- Browser: Chrome 90+, Firefox 88+, Safari 14+

---

### 13.2 Recommended Requirements

**Hardware**:

- Processor: Quad-core 2.5 GHz or better
- RAM: 8 GB or more
- Storage: 10 GB SSD
- Internet: High-speed connection

**Software**:

- OS: Windows 11, macOS 12+, or latest Linux
- Browser: Latest Chrome or Firefox
- Display: 1920x1080 or higher

---

## 14. Project Statistics

### 14.1 Code Statistics

**Backend**:

- Total Files: 50+
- Python Files: 25+
- Lines of Code: ~5,000+
- API Endpoints: 30+
- Services: 7
- Models: 4
- Routes: 7

**Frontend**:

- Total Files: 30+
- JavaScript Files: 20+
- CSS Files: 10+
- Lines of Code: ~5,000+
- Pages: 12
- Components: 3

**Total**:

- Total Files: 80+
- Total Lines: ~10,000+
- Languages: Python, JavaScript, CSS, HTML

---

### 14.2 Features Count

- **Major Modules**: 9
- **User Features**: 8
- **Recruiter Features**: 3
- **AI Features**: 4
- **Analytics**: 5 charts
- **Database Collections**: 5

---

### 14.3 Dependencies

**Backend**:

- Core: 5 packages
- Database: 2 packages
- Auth: 3 packages
- NLP/ML: 4 packages
- AI: 1 package
- Utils: 5 packages
- Total: 20+ packages

**Frontend**:

- Core: 5 packages
- UI: 3 packages
- Total: 8+ packages

---

## 15. Use Cases & User Flow

### 15.1 Job Seeker Journey

**Scenario**: Fresh graduate looking for first job

**Flow**:

1. **Sign Up** → Create account as "user"
2. **Upload Resume** → Get ATS score (e.g., 65/100)
3. **Review Feedback** → See missing skills and suggestions
4. **Build Better Resume** → Use Resume Builder with suggestions
5. **Re-analyze** → New score (e.g., 85/100)
6. **Browse Jobs** → Find matching positions
7. **Apply** → Submit application with best resume
8. **Prepare Interview** → Use Mock Interview for practice
9. **Track Applications** → Monitor status
10. **Get Shortlisted** → Receive interview call

---

### 15.2 Career Changer Journey

**Scenario**: Software Engineer wanting to become Data Scientist

**Flow**:

1. **Login** → Access platform
2. **Career Twin** → Input current skills (Python, SQL)
3. **View Matches** → See Data Scientist career profile
4. **Career Path Generator** → Generate roadmap
5. **Review Roadmap** → See learning phases, skills, timeline
6. **Follow Plan** → Learn required skills
7. **Update Resume** → Add new skills and projects
8. **Apply Jobs** → Target Data Scientist positions
9. **Practice Interviews** → Use Mock Interview for Data Science
10. **Track Progress** → View analytics dashboard

---

### 15.3 Recruiter Journey

**Scenario**: HR Manager hiring Software Engineers

**Flow**:

1. **Sign Up** → Create account as "recruiter"
2. **Post Job** → Fill job details and requirements
3. **Receive Applications** → Candidates start applying
4. **Review Applicants** → View ATS-ranked list
5. **Check Profiles** → See detailed candidate info
6. **Shortlist** → Select top candidates
7. **Contact** → Reach out via email
8. **Conduct Interviews** → Schedule and interview
9. **Hire** → Select best candidate
10. **Close Job** → Mark position as filled

---

## 16. Performance & Optimization

### 16.1 Backend Optimizations

**Database**:

- Indexing on frequently queried fields
- Connection pooling
- Async operations with Motor
- Query optimization

**API**:

- Response caching (planned)
- Pagination for large datasets
- Lazy loading
- Compression

**File Processing**:

- Asynchronous file uploads
- Chunked reading for large files
- Temporary file cleanup
- File size limits

---

### 16.2 Frontend Optimizations

**React**:

- Component lazy loading
- Memoization with useMemo/useCallback
- Virtual scrolling for long lists
- Code splitting

**Assets**:

- Image optimization
- CSS minification
- JavaScript bundling
- Gzip compression

**UX**:

- Loading states
- Skeleton screens
- Optimistic updates
- Error boundaries

---

## 17. Future Enhancements

### 17.1 Planned Features

**Short-term** (1-3 months):

1. **Email Notifications**:
   - Application status updates
   - Interview reminders
   - New job alerts
2. **Resume Templates**:
   - More template designs
   - Custom color themes
   - Template marketplace
3. **Advanced Analytics**:
   - Industry benchmarking
   - Skill gap analysis
   - Career trajectory prediction
4. **Mobile App**:
   - React Native iOS/Android app
   - Push notifications
   - Offline mode

---

### 17.2 Long-term Vision

**Medium-term** (3-6 months):

1. **Video Interviews**:
   - Record practice interviews
   - AI body language analysis
   - Speech analysis
2. **Company Pages**:
   - Company profiles
   - Employee reviews
   - Salary insights
3. **Skills Assessment**:
   - Online coding tests
   - Technical assessments
   - Skill certification
4. **Networking**:
   - User connections
   - Mentorship program
   - Forums and discussions

**Long-term** (6-12 months):

1. **AI Resume Generator**:
   - Generate resume from LinkedIn
   - Auto-fill from work history
   - Smart content suggestions
2. **Salary Negotiation**:
   - Salary calculator
   - Negotiation tips
   - Market insights
3. **Learning Platform**:
   - Integrated courses
   - Skill badges
   - Progress tracking
4. **API Marketplace**:
   - Third-party integrations
   - Plugin system
   - Developer API

---

## 18. Testing Strategy

### 18.1 Backend Testing

**Unit Tests**:

```python
# test_ats_scorer.py
import pytest
from app.services.ats_scorer import ATSScorer

def test_format_score():
    scorer = ATSScorer()
    text = "Valid resume with 600 words..."
    score = scorer.calculate_format_score(text)
    assert 70 <= score <= 100

def test_skill_extraction():
    text = "Proficient in Python, JavaScript, and React"
    skills = extract_skills(text)
    assert "Python" in skills
    assert "JavaScript" in skills
```

**Integration Tests**:

```python
# test_api.py
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_signup():
    response = client.post("/api/auth/signup", json={
        "name": "Test User",
        "email": "test@example.com",
        "password": "TestPass123"
    })
    assert response.status_code == 201
    assert "access_token" in response.json()
```

---

### 18.2 Frontend Testing

**Component Tests**:

```javascript
// ResumeAnalyzer.test.js
import { render, screen } from "@testing-library/react";
import ResumeAnalyzer from "./ResumeAnalyzer";

test("renders upload button", () => {
  render(<ResumeAnalyzer />);
  const button = screen.getByText(/Upload Resume/i);
  expect(button).toBeInTheDocument();
});
```

**E2E Tests** (Planned):

- Selenium or Cypress
- User flow testing
- Cross-browser testing

---

## 19. Deployment Guide

### 19.1 Local Deployment

**Already covered in Setup & Installation (Section 12)**

---

### 19.2 Production Deployment

**Backend (Digital Ocean / AWS / Heroku)**:

1. **Prepare for Production**:

```python
# Update main.py
app = FastAPI(
    title="ORBIT API",
    docs_url=None if settings.ENVIRONMENT == "production" else "/docs",
    redoc_url=None if settings.ENVIRONMENT == "production" else "/redoc"
)
```

2. **Set Environment Variables**:

```bash
MONGODB_URL=mongodb+srv://username:password@cluster.mongodb.net/
SECRET_KEY=<strong-random-key>
GEMINI_API_KEY=<your-key>
FRONTEND_URL=https://your-frontend.com
ENVIRONMENT=production
```

3. **Deploy Backend**:

```bash
# Using Heroku
heroku create orbit-api
heroku config:set MONGODB_URL=<your-mongodb-url>
git push heroku main

# Using Docker
docker build -t orbit-backend .
docker run -p 8000:8000 orbit-backend
```

---

**Frontend (Vercel / Netlify / AWS S3)**:

1. **Build Production**:

```bash
cd frontend
npm run build
```

2. **Deploy to Vercel**:

```bash
npm install -g vercel
vercel --prod
```

3. **Deploy to Netlify**:

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

---

**MongoDB (MongoDB Atlas)**:

1. Create cluster on MongoDB Atlas
2. Configure IP whitelist
3. Create database user
4. Get connection string
5. Update backend .env

---

## 20. Conclusion

### 20.1 Project Summary

ORBIT is a comprehensive AI-powered career enhancement platform that successfully integrates:

- Real ATS scoring algorithms
- Advanced NLP and ML techniques
- Google Gemini AI for intelligent insights
- Modern web technologies (React + FastAPI)
- Professional recruiter tools
- Complete job application workflow

---

### 20.2 Key Achievements

✅ **9 Complete Modules**: All features fully functional
✅ **Real ATS Scoring**: Not random, uses TF-IDF + Cosine Similarity
✅ **AI Integration**: Google Gemini 2.0 Flash for smart features
✅ **Professional UI**: Clean, responsive, user-friendly design
✅ **Full Stack**: Complete frontend and backend implementation
✅ **Database**: MongoDB with proper schema design
✅ **Security**: JWT auth, password hashing, input validation
✅ **Documentation**: Comprehensive docs for setup and usage

---

### 20.3 Learning Outcomes

**Technical Skills Developed**:

- Full-stack web development
- API design and implementation
- NLP and ML algorithm implementation
- AI API integration
- Database design
- Authentication and security
- UI/UX design
- Project management

---

### 20.4 Impact & Value

**For Users**:

- Better resumes → More interview calls
- Interview practice → Better performance
- Career guidance → Clear roadmap
- Job matching → Relevant opportunities

**For Recruiters**:

- Efficient candidate screening
- ATS-based ranking
- Detailed candidate profiles
- Streamlined hiring process

**For Industry**:

- Reduces hiring time
- Improves candidate quality
- Democratizes career advancement
- Leverages AI for better outcomes

---

### 20.5 Repository Structure

```
orbit-platform/
├── backend/
│   ├── app/
│   │   ├── models/          # Data models
│   │   ├── routes/          # API endpoints
│   │   ├── services/        # Business logic
│   │   ├── database/        # DB connection
│   │   ├── utils/           # Helper functions
│   │   ├── data/            # JSON datasets
│   │   ├── uploads/         # File uploads
│   │   ├── main.py          # FastAPI app
│   │   └── config.py        # Configuration
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # Environment template
│   └── README.md            # Backend docs
│
├── frontend/
│   ├── public/
│   │   └── index.html       # HTML template
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # React context
│   │   ├── pages/           # Page components
│   │   ├── services/        # API client
│   │   ├── styles/          # CSS files
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   ├── package.json         # Node dependencies
│   ├── .env.example         # Environment template
│   └── README.md            # Frontend docs
│
├── COMPLETE_PROJECT_DOCUMENTATION.md  # This file
├── README.md                          # Main README
├── PROJECT_SUMMARY.md                 # Project summary
├── SETUP_GUIDE.md                     # Setup instructions
├── ENHANCEMENTS_SUMMARY.md            # Feature updates
├── WHATS_NEW.md                       # Latest changes
├── APPLICATION_TRACKING_FEATURE.md    # Application feature
├── INSTALL.bat                        # Installation script
├── START_BACKEND.bat                  # Backend launcher
├── START_FRONTEND.bat                 # Frontend launcher
└── RUN_APPLICATION.bat                # Full app launcher
```

---

### 20.6 Acknowledgments

**Technologies Used**:

- React (Meta)
- FastAPI (Sebastián Ramírez)
- MongoDB (MongoDB Inc.)
- spaCy (Explosion AI)
- Google Gemini (Google)
- Scikit-learn (scikit-learn developers)

**Inspiration**:

- ATS systems (Applicant Tracking Systems)
- Online resume builders
- Interview preparation platforms
- Career coaching services

---

### 20.7 Contact & Support

**Project Repository**: [GitHub Link]
**Documentation**: [Docs Link]
**Developer**: Aavishkarr Team
**Email**: support@orbit.com (example)
**Issues**: GitHub Issues page

---

### 20.8 License

This project is developed as a B.Tech final year project. Academic use is encouraged. For commercial use, please contact the developers.

---

### 20.9 Final Notes

**For Presentations (PPT)**:

- Use the sections as slides
- Include diagrams from architecture section
- Show code snippets from algorithms
- Demo the features live
- Highlight unique aspects (real ATS scoring, AI integration)

**For Documentation**:

- This file serves as complete documentation
- Can be converted to PDF using pandoc or similar tools
- Can be hosted as a website using MkDocs or similar
- Sections can be extracted for specific docs (User Manual, API Docs, etc.)

**For Project Report**:

- Combine with PROJECT_SUMMARY.md
- Add screenshots
- Include test results
- Add references
- Follow your institution's format

---

## END OF DOCUMENTATION

**Total Document Statistics**:

- **Words**: 15,000+
- **Sections**: 20 major sections
- **Subsections**: 100+
- **Code Examples**: 50+
- **Diagrams**: 10+
- **Tables**: 15+

This documentation provides everything needed for:
✅ PowerPoint Presentations
✅ Project Reports
✅ User Manuals
✅ Developer Documentation
✅ API Documentation
✅ Setup Guides
✅ Technical Specifications

**Good luck with your project presentation and defense!** 🚀
