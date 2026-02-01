import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { resumeAPI, interviewAPI, analyticsAPI } from '../services/api';
import './Dashboard.css';

function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [analyticsRes, resumesRes, interviewsRes] = await Promise.all([
        analyticsAPI.getDashboard(),
        resumeAPI.getMyResumes(),
        interviewAPI.getMyInterviews(),
      ]);

      setStats({
        analytics: analyticsRes.data.overview,
        recentResumes: resumesRes.data.resumes.slice(0, 3),
        recentInterviews: interviewsRes.data.interviews.slice(0, 3),
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-container">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="dashboard">
        <div className="page-header">
          <h1 className="page-title">Welcome back, {user?.full_name}!</h1>
          <p className="page-description">
            Track your progress and continue your career journey
          </p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📄</div>
            <div className="stat-content">
              <div className="stat-value">{stats?.analytics?.total_resumes || 0}</div>
              <div className="stat-label">Resumes Created</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-value">
                {stats?.analytics?.latest_ats_score || 0}
              </div>
              <div className="stat-label">Latest ATS Score</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🎤</div>
            <div className="stat-content">
              <div className="stat-value">
                {stats?.analytics?.total_interviews || 0}
              </div>
              <div className="stat-label">Mock Interviews</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">💡</div>
            <div className="stat-content">
              <div className="stat-value">
                {stats?.analytics?.total_skills || 0}
              </div>
              <div className="stat-label">Skills Tracked</div>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="dashboard-section">
            <h2 className="section-title">Quick Actions</h2>
            <div className="quick-actions">
              <Link to="/resume-analyzer" className="action-card">
                <div className="action-icon">🔍</div>
                <h3>Analyze Resume</h3>
                <p>Upload and get instant ATS feedback</p>
              </Link>

              <Link to="/resume-builder" className="action-card">
                <div className="action-icon">✍️</div>
                <h3>Build Resume</h3>
                <p>Create ATS-friendly resume</p>
              </Link>

              <Link to="/mock-interview" className="action-card">
                <div className="action-icon">🎙️</div>
                <h3>Mock Interview</h3>
                <p>Practice with AI interviewer</p>
              </Link>

              <Link to="/career-twin" className="action-card">
                <div className="action-icon">👥</div>
                <h3>Career Twin</h3>
                <p>Find your career match</p>
              </Link>

              <Link to="/career-path" className="action-card">
                <div className="action-icon">🗺️</div>
                <h3>Career Path</h3>
                <p>Generate personalized roadmap</p>
              </Link>

              <Link to="/jobs" className="action-card">
                <div className="action-icon">💼</div>
                <h3>Browse Jobs</h3>
                <p>Find matching opportunities</p>
              </Link>

              <Link to="/my-applications" className="action-card">
                <div className="action-icon">📋</div>
                <h3>My Applications</h3>
                <p>Track application status</p>
              </Link>

              <Link to="/analytics" className="action-card">
                <div className="action-icon">📊</div>
                <h3>Analytics</h3>
                <p>View your progress</p>
              </Link>
            </div>
          </div>

          <div className="dashboard-section">
            <h2 className="section-title">Recent Activity</h2>

            {stats?.recentResumes && stats.recentResumes.length > 0 ? (
              <div className="activity-list">
                <h3 className="activity-subtitle">Recent Resumes</h3>
                {stats.recentResumes.map((resume) => (
                  <div key={resume.id} className="activity-item">
                    <div className="activity-info">
                      <div className="activity-title">Resume v{resume.version}</div>
                      <div className="activity-date">
                        {new Date(resume.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    {resume.analysis_result && (
                      <div className="activity-score">
                        ATS: {resume.analysis_result.ats_score}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p>No resumes yet. Create your first one!</p>
              </div>
            )}

            {stats?.recentInterviews && stats.recentInterviews.length > 0 && (
              <div className="activity-list">
                <h3 className="activity-subtitle">Recent Interviews</h3>
                {stats.recentInterviews.map((interview) => (
                  <div key={interview.id} className="activity-item">
                    <div className="activity-info">
                      <div className="activity-title">{interview.role}</div>
                      <div className="activity-date">
                        {new Date(interview.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    {interview.completed && (
                      <div className="activity-score">
                        Score: {interview.overall_score}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
