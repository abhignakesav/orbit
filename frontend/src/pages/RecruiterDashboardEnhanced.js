import React, { useState, useEffect } from 'react';
import { recruiterAPI } from '../services/api';
import './RecruiterDashboardEnhanced.css';

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPostJob, setShowPostJob] = useState(false);
  const [stats, setStats] = useState(null);

  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    description: '',
    required_skills: [],
    experience_level: 'Mid',
    location: '',
    job_type: 'Full-time',
    salary_range: '',
  });

  const [skillInput, setSkillInput] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await recruiterAPI.getMyJobs();
      setJobs(response.data.jobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplicants = async (jobId) => {
    try {
      const response = await recruiterAPI.getApplicants(jobId);
      setApplicants(response.data.applicants);
      setStats(response.data.status_breakdown);
    } catch (error) {
      console.error('Error fetching applicants:', error);
    }
  };

  const handleJobSelect = (job) => {
    setSelectedJob(job);
    setSelectedApplicant(null);
    fetchApplicants(job.id);
  };

  const handleApplicantSelect = (applicant) => {
    setSelectedApplicant(applicant);
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    try {
      await recruiterAPI.postJob(newJob);
      setShowPostJob(false);
      setNewJob({
        title: '',
        company: '',
        description: '',
        required_skills: [],
        experience_level: 'Mid',
        location: '',
        job_type: 'Full-time',
        salary_range: '',
      });
      fetchJobs();
    } catch (error) {
      console.error('Error posting job:', error);
    }
  };

  const addSkill = () => {
    if (skillInput.trim() && !newJob.required_skills.includes(skillInput.trim())) {
      setNewJob({
        ...newJob,
        required_skills: [...newJob.required_skills, skillInput.trim()],
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setNewJob({
      ...newJob,
      required_skills: newJob.required_skills.filter((s) => s !== skill),
    });
  };

  const updateApplicationStatus = async (applicationId, status) => {
    try {
      await recruiterAPI.updateApplicationStatus(applicationId, status);
      fetchApplicants(selectedJob.id);
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'shortlisted':
        return 'success';
      case 'rejected':
        return 'danger';
      default:
        return 'warning';
    }
  };

  return (
    <div className="container recruiter-container">
      <div className="recruiter-header">
        <div>
          <h1 className="page-title">Recruiter Dashboard</h1>
          <p className="page-description">Manage your job postings and candidates</p>
        </div>
        <button onClick={() => setShowPostJob(true)} className="btn btn-primary">
          + Post New Job
        </button>
      </div>

      {showPostJob && (
        <div className="modal-overlay" onClick={() => setShowPostJob(false)}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <h2>Post New Job</h2>
            <form onSubmit={handlePostJob}>
              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Job Title *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newJob.title}
                    onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Company *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newJob.company}
                    onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={newJob.description}
                  onChange={(e) => setNewJob({ ...newJob, description: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Location *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={newJob.location}
                    onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Job Type *</label>
                  <select
                    className="form-control"
                    value={newJob.job_type}
                    onChange={(e) => setNewJob({ ...newJob, job_type: e.target.value })}
                  >
                    <option>Full-time</option>
                    <option>Part-time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Experience Level *</label>
                  <select
                    className="form-control"
                    value={newJob.experience_level}
                    onChange={(e) =>
                      setNewJob({ ...newJob, experience_level: e.target.value })
                    }
                  >
                    <option>Entry</option>
                    <option>Mid</option>
                    <option>Senior</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Salary Range</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g., $80,000 - $120,000"
                    value={newJob.salary_range}
                    onChange={(e) =>
                      setNewJob({ ...newJob, salary_range: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Required Skills *</label>
                <div className="input-with-button">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Add a skill..."
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyPress={(e) =>
                      e.key === 'Enter' && (e.preventDefault(), addSkill())
                    }
                  />
                  <button type="button" onClick={addSkill} className="btn btn-secondary">
                    Add
                  </button>
                </div>
                <div className="skills-list mt-2">
                  {newJob.required_skills.map((skill) => (
                    <span key={skill} className="badge badge-primary">
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="badge-remove"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                <button type="submit" className="btn btn-primary">
                  Post Job
                </button>
                <button
                  type="button"
                  onClick={() => setShowPostJob(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="recruiter-layout">
        <div className="jobs-panel">
          <div className="panel-header">
            <h2>Your Job Postings ({jobs.length})</h2>
          </div>

          {loading ? (
            <div className="loading-spinner"></div>
          ) : jobs.length === 0 ? (
            <div className="empty-state">
              <p>No jobs posted yet.</p>
              <button onClick={() => setShowPostJob(true)} className="btn btn-primary">
                Post Your First Job
              </button>
            </div>
          ) : (
            <div className="jobs-list">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className={`job-card ${selectedJob?.id === job.id ? 'active' : ''}`}
                  onClick={() => handleJobSelect(job)}
                >
                  <h3>{job.title}</h3>
                  <p className="job-company">{job.company}</p>
                  <div className="job-meta">
                    <span className="badge badge-primary">{job.job_type}</span>
                    <span className="job-location">{job.location}</span>
                  </div>
                  <div className="job-stats">
                    <span className="stat">
                      👥 {job.applicants_count} applicants
                    </span>
                    <span className={`status-badge ${job.status}`}>
                      {job.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {selectedJob && (
          <div className="applicants-panel">
            <div className="panel-header">
              <h2>Applicants for: {selectedJob.title}</h2>
              {stats && (
                <div className="status-stats">
                  <span className="stat-item pending">{stats.pending} Pending</span>
                  <span className="stat-item shortlisted">
                    {stats.shortlisted} Shortlisted
                  </span>
                  <span className="stat-item rejected">{stats.rejected} Rejected</span>
                </div>
              )}
            </div>

            {applicants.length === 0 ? (
              <div className="empty-state">
                <p>No applicants yet for this job.</p>
              </div>
            ) : (
              <div className="applicants-grid">
                <div className="applicants-list">
                  {applicants.map((applicant) => (
                    <div
                      key={applicant.application_id}
                      className={`applicant-card ${
                        selectedApplicant?.application_id === applicant.application_id
                          ? 'active'
                          : ''
                      }`}
                      onClick={() => handleApplicantSelect(applicant)}
                    >
                      <div className="applicant-header">
                        <div>
                          <h4>{applicant.applicant_name}</h4>
                          <p className="applicant-email">{applicant.applicant_email}</p>
                        </div>
                        <div className="ats-score-badge">
                          <div className="score">{applicant.ats_score}</div>
                          <div className="label">ATS</div>
                        </div>
                      </div>

                      <div className="applicant-skills">
                        {applicant.skills.slice(0, 4).map((skill, i) => (
                          <span key={i} className="skill-tag">
                            {skill}
                          </span>
                        ))}
                        {applicant.skills.length > 4 && (
                          <span className="skill-tag">+{applicant.skills.length - 4}</span>
                        )}
                      </div>

                      <div className="applicant-footer">
                        <span className="applied-date">Applied: {applicant.applied_at}</span>
                        <span className={`badge badge-${getStatusColor(applicant.status)}`}>
                          {applicant.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {selectedApplicant && (
                  <div className="applicant-profile">
                    <div className="profile-header">
                      <h3>{selectedApplicant.applicant_name}</h3>
                      <div className="header-actions">
                        {selectedApplicant.status === 'pending' && (
                          <>
                            <button
                              onClick={() =>
                                updateApplicationStatus(
                                  selectedApplicant.application_id,
                                  'shortlisted'
                                )
                              }
                              className="btn btn-success btn-sm"
                            >
                              Shortlist
                            </button>
                            <button
                              onClick={() =>
                                updateApplicationStatus(
                                  selectedApplicant.application_id,
                                  'rejected'
                                )
                              }
                              className="btn btn-danger btn-sm"
                            >
                              Reject
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="profile-section">
                      <strong>Contact:</strong>
                      <p>{selectedApplicant.applicant_email}</p>
                    </div>

                    <div className="profile-section">
                      <strong>ATS Score:</strong>
                      <div className="score-display">
                        <div className="score-value">{selectedApplicant.ats_score}/100</div>
                        <div className="score-bar">
                          <div
                            className="score-fill"
                            style={{ width: `${selectedApplicant.ats_score}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {selectedApplicant.resume && (
                      <>
                        {selectedApplicant.resume.professional_summary && (
                          <div className="profile-section">
                            <strong>Professional Summary:</strong>
                            <p>{selectedApplicant.resume.professional_summary}</p>
                          </div>
                        )}

                        <div className="profile-section">
                          <strong>Skills:</strong>
                          <div className="skills-list">
                            {selectedApplicant.skills.map((skill, i) => (
                              <span key={i} className="badge badge-primary">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>

                        {selectedApplicant.resume.experience &&
                          selectedApplicant.resume.experience.length > 0 && (
                            <div className="profile-section">
                              <strong>Experience:</strong>
                              {selectedApplicant.resume.experience.map((exp, i) => (
                                <div key={i} className="experience-item">
                                  <h4>{exp.position}</h4>
                                  <p className="company-name">{exp.company}</p>
                                  <p className="duration">
                                    {exp.start_date} - {exp.end_date}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}

                        {selectedApplicant.resume.education &&
                          selectedApplicant.resume.education.length > 0 && (
                            <div className="profile-section">
                              <strong>Education:</strong>
                              {selectedApplicant.resume.education.map((edu, i) => (
                                <div key={i} className="education-item">
                                  <h4>{edu.degree}</h4>
                                  <p>{edu.institution}</p>
                                  <p className="duration">
                                    {edu.start_date} - {edu.end_date}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                      </>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecruiterDashboard;
