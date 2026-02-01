import React, { useState, useEffect } from 'react';
import { recruiterAPI } from '../services/api';
import './RecruiterDashboard.css';

function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPostJob, setShowPostJob] = useState(false);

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
    } catch (error) {
      console.error('Error fetching applicants:', error);
    }
  };

  const handleJobSelect = (job) => {
    setSelectedJob(job);
    fetchApplicants(job.id);
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    try {
      await recruiterAPI.postJob(newJob);
      setShowPostJob(false);
      fetchJobs();
    } catch (error) {
      console.error('Error posting job:', error);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Recruiter Dashboard</h1>
        <button onClick={() => setShowPostJob(true)} className="btn btn-primary">
          Post New Job
        </button>
      </div>

      {showPostJob && (
        <div className="modal-overlay" onClick={() => setShowPostJob(false)}>
          <div className="modal-content card" onClick={(e) => e.stopPropagation()}>
            <h2>Post New Job</h2>
            <form onSubmit={handlePostJob}>
              <div className="form-group">
                <label className="form-label">Job Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={newJob.title}
                  onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Company</label>
                <input
                  type="text"
                  className="form-control"
                  value={newJob.company}
                  onChange={(e) => setNewJob({ ...newJob, company: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={newJob.description}
                  onChange={(e) =>
                    setNewJob({ ...newJob, description: e.target.value })
                  }
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control"
                  value={newJob.location}
                  onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                  required
                />
              </div>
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
            </form>
          </div>
        </div>
      )}

      <div className="recruiter-grid">
        <div className="jobs-section card">
          <h2>My Job Postings</h2>
          {jobs.length === 0 ? (
            <p>No jobs posted yet.</p>
          ) : (
            jobs.map((job) => (
              <div
                key={job.id}
                className={`job-item ${selectedJob?.id === job.id ? 'active' : ''}`}
                onClick={() => handleJobSelect(job)}
              >
                <h3>{job.title}</h3>
                <p>{job.company}</p>
                <span className="badge badge-primary">
                  {job.applicants_count} applicants
                </span>
              </div>
            ))
          )}
        </div>

        {selectedJob && (
          <div className="applicants-section card">
            <h2>Applicants for {selectedJob.title}</h2>
            {applicants.length === 0 ? (
              <p>No applicants yet.</p>
            ) : (
              applicants.map((applicant) => (
                <div key={applicant.application_id} className="applicant-card">
                  <div className="applicant-info">
                    <strong>ATS Score: {applicant.ats_score}</strong>
                    <span className={`badge badge-${applicant.status}`}>
                      {applicant.status}
                    </span>
                  </div>
                  <p>Applied: {applicant.applied_at}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default RecruiterDashboard;
