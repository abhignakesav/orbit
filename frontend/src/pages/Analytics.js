import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import './Analytics.css';

const COLORS = ['#003366', '#0066cc', '#00a3cc', '#28a745', '#ffc107'];

function Analytics() {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await analyticsAPI.getDashboard();
      setDashboard(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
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

  if (!dashboard) {
    return (
      <div className="container">
        <div className="empty-state card">
          <p>No analytics data available yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Analytics Dashboard</h1>
        <p className="page-description">Track your progress and performance metrics</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <div className="stat-value">{dashboard.overview.total_resumes}</div>
            <div className="stat-label">Total Resumes</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <div className="stat-value">{dashboard.overview.latest_ats_score}</div>
            <div className="stat-label">Latest ATS Score</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">🎤</div>
          <div className="stat-content">
            <div className="stat-value">{dashboard.overview.total_interviews}</div>
            <div className="stat-label">Mock Interviews</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💡</div>
          <div className="stat-content">
            <div className="stat-value">{dashboard.overview.total_skills}</div>
            <div className="stat-label">Skills Tracked</div>
          </div>
        </div>
      </div>

      {dashboard.ats_score_trend && dashboard.ats_score_trend.length > 0 && (
        <div className="card">
          <h2 className="section-title">ATS Score Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboard.ats_score_trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#0066cc"
                strokeWidth={2}
                dot={{ fill: '#0066cc', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {dashboard.skill_distribution && dashboard.skill_distribution.length > 0 && (
        <div className="card">
          <h2 className="section-title">Top Skills</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dashboard.skill_distribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="skill" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#003366" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {dashboard.interview_score_trend && dashboard.interview_score_trend.length > 0 && (
        <div className="card">
          <h2 className="section-title">Interview Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dashboard.interview_score_trend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#28a745"
                strokeWidth={2}
                dot={{ fill: '#28a745', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {dashboard.resume_history && dashboard.resume_history.length > 0 && (
        <div className="card">
          <h2 className="section-title">Resume History</h2>
          <div className="history-list">
            {dashboard.resume_history.map((resume, index) => (
              <div key={index} className="history-item">
                <div className="history-info">
                  <strong>Resume v{resume.version}</strong>
                  <span>{resume.created_at}</span>
                </div>
                <div className="history-score">ATS: {resume.ats_score}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Analytics;
