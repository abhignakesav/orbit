import React, { useState, useEffect } from 'react';
import { jobsAPI } from '../services/api';
import './MyApplications.css';

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, pending, shortlisted, rejected

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await jobsAPI.getMyApplications();
      setApplications(response.data.applications);
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending':
        return 'status-pending';
      case 'shortlisted':
        return 'status-shortlisted';
      case 'rejected':
        return 'status-rejected';
      default:
        return 'status-pending';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'shortlisted':
        return '✅';
      case 'rejected':
        return '❌';
      default:
        return '⏳';
    }
  };

  const filteredApplications = applications.filter((app) => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const statusCounts = {
    all: applications.length,
    pending: applications.filter((a) => a.status === 'pending').length,
    shortlisted: applications.filter((a) => a.status === 'shortlisted').length,
    rejected: applications.filter((a) => a.status === 'rejected').length,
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
      <div className="my-applications">
        <div className="page-header">
          <h1 className="page-title">My Applications</h1>
          <p className="page-description">Track your job applications and their status</p>
        </div>

        {/* Status Filter */}
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Applications
            <span className="count-badge">{statusCounts.all}</span>
          </button>
          <button
            className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            ⏳ Pending
            <span className="count-badge">{statusCounts.pending}</span>
          </button>
          <button
            className={`filter-tab ${filter === 'shortlisted' ? 'active' : ''}`}
            onClick={() => setFilter('shortlisted')}
          >
            ✅ Shortlisted
            <span className="count-badge">{statusCounts.shortlisted}</span>
          </button>
          <button
            className={`filter-tab ${filter === 'rejected' ? 'active' : ''}`}
            onClick={() => setFilter('rejected')}
          >
            ❌ Rejected
            <span className="count-badge">{statusCounts.rejected}</span>
          </button>
        </div>

        {/* Applications List */}
        {filteredApplications.length === 0 ? (
          <div className="empty-state card">
            <div className="empty-icon">📋</div>
            <h3>No {filter !== 'all' ? filter : ''} applications found</h3>
            <p>
              {filter === 'all'
                ? "You haven't applied to any jobs yet. Browse jobs and start applying!"
                : `You don't have any ${filter} applications at the moment.`}
            </p>
          </div>
        ) : (
          <div className="applications-list">
            {filteredApplications.map((application) => (
              <div key={application.application_id} className="application-card">
                <div className="application-header">
                  <div className="application-title-section">
                    <h3 className="application-title">{application.job.title}</h3>
                    <p className="application-company">{application.job.company}</p>
                  </div>
                  <div className={`status-badge ${getStatusBadgeClass(application.status)}`}>
                    <span className="status-icon">{getStatusIcon(application.status)}</span>
                    <span className="status-text">
                      {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                    </span>
                  </div>
                </div>

                <div className="application-details">
                  <div className="detail-item">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{application.job.location}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Job Type:</span>
                    <span className="detail-value">{application.job.job_type}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Applied On:</span>
                    <span className="detail-value">{application.applied_at}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">ATS Score:</span>
                    <span className="detail-value">
                      <span className="ats-score">{application.ats_score}</span>
                    </span>
                  </div>
                </div>

                {application.skills && application.skills.length > 0 && (
                  <div className="application-skills">
                    <span className="skills-label">Your Skills:</span>
                    <div className="skills-tags">
                      {application.skills.slice(0, 5).map((skill, index) => (
                        <span key={index} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                      {application.skills.length > 5 && (
                        <span className="skill-tag more">
                          +{application.skills.length - 5} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Status Message */}
                <div className="status-message">
                  {application.status === 'pending' && (
                    <p className="message-pending">
                      ⏳ Your application is under review. You'll be notified once the recruiter
                      takes action.
                    </p>
                  )}
                  {application.status === 'shortlisted' && (
                    <p className="message-success">
                      🎉 Congratulations! You've been shortlisted. The recruiter may contact you
                      soon.
                    </p>
                  )}
                  {application.status === 'rejected' && (
                    <p className="message-rejected">
                      Unfortunately, your application was not selected. Keep applying to more
                      opportunities!
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyApplications;
