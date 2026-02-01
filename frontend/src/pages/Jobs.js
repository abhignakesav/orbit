import React, { useState, useEffect } from 'react';
import { jobsAPI, resumeAPI } from '../services/api';
import './Jobs.css';

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [myResumes, setMyResumes] = useState([]);
  const [applyMethod, setApplyMethod] = useState('existing'); // 'existing' or 'upload'
  const [selectedResume, setSelectedResume] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [applying, setApplying] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);
  const [applyError, setApplyError] = useState('');

  useEffect(() => {
    fetchJobs();
    fetchMyResumes();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await jobsAPI.getAll();
      setJobs(response.data.jobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMyResumes = async () => {
    try {
      const response = await resumeAPI.getMyResumes();
      setMyResumes(response.data.resumes);
    } catch (error) {
      console.error('Error fetching resumes:', error);
    }
  };

  const handleApplyClick = () => {
    setShowApplyModal(true);
    setApplySuccess(false);
    setApplyError('');
    setResumeFile(null);
    setSelectedResume('');
  };

  const handleApplySubmit = async (e) => {
    e.preventDefault();
    setApplying(true);
    setApplyError('');

    try {
      const formData = new FormData();

      if (applyMethod === 'upload') {
        if (!resumeFile) {
          setApplyError('Please select a resume file');
          setApplying(false);
          return;
        }
        formData.append('file', resumeFile);
      } else {
        if (!selectedResume) {
          setApplyError('Please select a resume');
          setApplying(false);
          return;
        }
        formData.append('resume_id', selectedResume);
      }

      const response = await fetch(
        `${process.env.REACT_APP_API_URL || 'http://localhost:8000'}/api/jobs/${selectedJob.id}/apply-with-upload`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to apply');
      }

      setApplySuccess(true);
      setTimeout(() => {
        setShowApplyModal(false);
        setApplySuccess(false);
      }, 2000);
    } catch (error) {
      setApplyError(error.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type !== 'application/pdf' && !file.name.endsWith('.docx')) {
        setApplyError('Please upload a PDF or DOCX file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setApplyError('File size should be less than 5MB');
        return;
      }
      setResumeFile(file);
      setApplyError('');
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
      <div className="page-header">
        <h1 className="page-title">Job Opportunities</h1>
        <p className="page-description">Browse and apply to matching job positions</p>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state card">
          <p>No active job postings at the moment.</p>
        </div>
      ) : (
        <div className="jobs-grid">
          <div className="jobs-list">
            {jobs.map((job) => (
              <div
                key={job.id}
                className={`job-card ${selectedJob?.id === job.id ? 'active' : ''}`}
                onClick={() => setSelectedJob(job)}
              >
                <h3>{job.title}</h3>
                <p className="job-company">{job.company}</p>
                <div className="job-meta">
                  <span className="badge badge-primary">{job.job_type}</span>
                  <span>{job.location}</span>
                </div>
                <div className="job-skills">
                  {job.required_skills.slice(0, 3).map((skill, i) => (
                    <span key={i} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                  {job.required_skills.length > 3 && (
                    <span className="skill-tag">+{job.required_skills.length - 3}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {selectedJob && (
            <div className="job-details card">
              <h2>{selectedJob.title}</h2>
              <p className="job-company">{selectedJob.company}</p>

              <div className="job-info">
                <div className="info-item">
                  <strong>Location:</strong>
                  <span>{selectedJob.location}</span>
                </div>
                <div className="info-item">
                  <strong>Type:</strong>
                  <span>{selectedJob.job_type}</span>
                </div>
                <div className="info-item">
                  <strong>Experience:</strong>
                  <span>{selectedJob.experience_level}</span>
                </div>
                {selectedJob.salary_range && (
                  <div className="info-item">
                    <strong>Salary:</strong>
                    <span>{selectedJob.salary_range}</span>
                  </div>
                )}
              </div>

              <div className="job-description">
                <h3>Description</h3>
                <p>{selectedJob.description}</p>
              </div>

              <div className="job-skills-full">
                <h3>Required Skills</h3>
                <div className="skills-list">
                  {selectedJob.required_skills.map((skill, i) => (
                    <span key={i} className="badge badge-primary">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary btn-lg" onClick={handleApplyClick}>
                Apply Now
              </button>
            </div>
          )}
        </div>
      )}

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Apply for {selectedJob?.title}</h2>
              <button className="modal-close" onClick={() => setShowApplyModal(false)}>
                ×
              </button>
            </div>

            {applySuccess ? (
              <div className="success-message">
                <div className="success-icon">✅</div>
                <h3>Application Submitted!</h3>
                <p>Your application has been sent successfully.</p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit}>
                <div className="modal-body">
                  <div className="apply-method-selector">
                    <button
                      type="button"
                      className={`method-btn ${applyMethod === 'existing' ? 'active' : ''}`}
                      onClick={() => setApplyMethod('existing')}
                    >
                      📄 Use Existing Resume
                    </button>
                    <button
                      type="button"
                      className={`method-btn ${applyMethod === 'upload' ? 'active' : ''}`}
                      onClick={() => setApplyMethod('upload')}
                    >
                      📤 Upload New Resume
                    </button>
                  </div>

                  {applyMethod === 'existing' ? (
                    <div className="form-group">
                      <label>Select Resume</label>
                      {myResumes.length === 0 ? (
                        <p className="info-text">
                          You don't have any saved resumes. Upload a new one below.
                        </p>
                      ) : (
                        <select
                          value={selectedResume}
                          onChange={(e) => setSelectedResume(e.target.value)}
                          required
                        >
                          <option value="">Choose a resume...</option>
                          {myResumes.map((resume) => (
                            <option key={resume.id} value={resume.id}>
                              Resume v{resume.version} - ATS Score:{' '}
                              {resume.analysis_result?.ats_score || 'N/A'}
                            </option>
                          ))}
                        </select>
                      )}
                    </div>
                  ) : (
                    <div className="form-group">
                      <label>Upload Resume (PDF or DOCX)</label>
                      <div className="file-upload">
                        <input
                          type="file"
                          accept=".pdf,.docx"
                          onChange={handleFileChange}
                          required
                        />
                        {resumeFile && (
                          <p className="file-name">
                            Selected: {resumeFile.name} ({(resumeFile.size / 1024).toFixed(1)} KB)
                          </p>
                        )}
                      </div>
                      <p className="help-text">
                        Your resume will be automatically analyzed for ATS score
                      </p>
                    </div>
                  )}

                  {applyError && <div className="error-message">{applyError}</div>}
                </div>

                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowApplyModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={applying}>
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Jobs;
