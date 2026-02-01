import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import ResumeBuilder from './pages/ResumeBuilder';
import MockInterview from './pages/MockInterview';
import CareerTwin from './pages/CareerTwinNew';
import CareerPathGenerator from './pages/CareerPathGenerator';
import Analytics from './pages/Analytics';
import Jobs from './pages/Jobs';
import MyApplications from './pages/MyApplications';
import RecruiterDashboard from './pages/RecruiterDashboardEnhanced';

// Components
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';

import './App.css';

function AppRoutes() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route
              path="/dashboard"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/resume-analyzer"
              element={
                <PrivateRoute>
                  <ResumeAnalyzer />
                </PrivateRoute>
              }
            />
            <Route
              path="/resume-builder"
              element={
                <PrivateRoute>
                  <ResumeBuilder />
                </PrivateRoute>
              }
            />
            <Route
              path="/mock-interview"
              element={
                <PrivateRoute>
                  <MockInterview />
                </PrivateRoute>
              }
            />
            <Route
              path="/career-twin"
              element={
                <PrivateRoute>
                  <CareerTwin />
                </PrivateRoute>
              }
            />
            <Route
              path="/career-path"
              element={
                <PrivateRoute>
                  <CareerPathGenerator />
                </PrivateRoute>
              }
            />
            <Route
              path="/analytics"
              element={
                <PrivateRoute>
                  <Analytics />
                </PrivateRoute>
              }
            />
            <Route
              path="/jobs"
              element={
                <PrivateRoute>
                  <Jobs />
                </PrivateRoute>
              }
            />
            <Route
              path="/my-applications"
              element={
                <PrivateRoute>
                  <MyApplications />
                </PrivateRoute>
              }
            />
            <Route
              path="/recruiter"
              element={
                <PrivateRoute requiredRole="recruiter">
                  <RecruiterDashboard />
                </PrivateRoute>
              }
            />

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
