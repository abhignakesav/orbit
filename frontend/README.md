# ORBIT Frontend

React frontend for ORBIT (Optimized Resume Builder with Intelligent Talent Insights)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

The default API URL is `http://localhost:8000`. Update if needed.

### 3. Run Development Server

```bash
npm start
```

Application will open at http://localhost:3000

### 4. Build for Production

```bash
npm run build
```

## Features

- User Authentication (Signup/Login)
- Resume Analyzer with ATS Scoring
- Resume Builder with Templates
- AI Mock Interview System
- Career Twin Finder
- Job Matching
- Analytics Dashboard
- Recruiter Dashboard

## Technology Stack

- React 18
- React Router 6
- Axios (API calls)
- Recharts (Analytics charts)
- Plain CSS (No framework)

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   └── PrivateRoute.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   ├── Dashboard.js
│   │   ├── ResumeAnalyzer.js
│   │   ├── ResumeBuilder.js
│   │   ├── MockInterview.js
│   │   ├── CareerTwin.js
│   │   ├── Jobs.js
│   │   ├── Analytics.js
│   │   └── RecruiterDashboard.js
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Notes

- Make sure backend is running on port 8000
- All pages are protected except Login/Signup
- JWT token is stored in localStorage
- Auto-redirect to login if token expires
