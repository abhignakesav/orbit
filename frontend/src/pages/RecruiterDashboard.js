import React, { useState, useEffect } from 'react';
import { recruiterAPI } from '../services/api';
import {
    Plus, Briefcase, Users, Eye, Loader2, X, MapPin,
    Clock, CheckCircle, XCircle, Calendar,
    FileText, User
} from 'lucide-react';
import '../styles/RecruiterDashboard.css';

function RecruiterDashboard() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showJobForm, setShowJobForm] = useState(false);
    const [selectedJob, setSelectedJob] = useState(null);
    const [applicants, setApplicants] = useState([]);
    const [loadingApplicants, setLoadingApplicants] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [jobForm, setJobForm] = useState({
        title: '',
        company: '',
        location: '',
        job_type: 'Full-time',
        salary: '',
        description: '',
        requirements: '',
        skills: '',
    });

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const response = await recruiterAPI.getMyJobs();
            setJobs(response.data.jobs || []);
        } catch (err) {
            setError('Failed to load jobs');
        } finally {
            setLoading(false);
        }
    };

    const fetchApplicants = async (jobId) => {
        setLoadingApplicants(true);
        try {
            const response = await recruiterAPI.getApplicants(jobId);
            setApplicants(response.data.applicants || []);
        } catch (err) {
            setError('Failed to load applicants');
        } finally {
            setLoadingApplicants(false);
        }
    };

    const handleJobSelect = (job) => {
        setSelectedJob(job);
        fetchApplicants(job._id);
    };

    const handleSubmitJob = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');

        try {
            const jobData = {
                ...jobForm,
                requirements: jobForm.requirements.split('\n').filter(r => r.trim()),
                skills: jobForm.skills.split(',').map(s => s.trim()).filter(s => s),
            };

            await recruiterAPI.postJob(jobData);
            setSuccess('Job posted successfully!');
            setShowJobForm(false);
            setJobForm({
                title: '',
                company: '',
                location: '',
                job_type: 'Full-time',
                salary: '',
                description: '',
                requirements: '',
                skills: '',
            });
            fetchJobs();
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to post job');
        } finally {
            setSubmitting(false);
        }
    };

    const updateApplicationStatus = async (applicationId, status) => {
        try {
            await recruiterAPI.updateApplicationStatus(applicationId, status);
            setApplicants(applicants.map(app =>
                app._id === applicationId ? { ...app, status } : app
            ));
            setSuccess(`Application ${status.toLowerCase()}!`);
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError('Failed to update status');
        }
    };

    const stats = {
        totalJobs: jobs.length,
        totalApplicants: jobs.reduce((sum, job) => sum + (job.applicant_count || 0), 0),
        activeJobs: jobs.filter(job => job.status === 'active').length,
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <div>
                        <h1 className="page-title">Recruiter Dashboard</h1>
                        <p className="page-description">Manage your job postings and applications</p>
                    </div>
                    <button onClick={() => setShowJobForm(true)} className="btn btn-primary">
                        <Plus size={18} />
                        <span>Post New Job</span>
                    </button>
                </div>

                {error && <div className="alert alert-danger"><span>{error}</span></div>}
                {success && <div className="alert alert-success"><CheckCircle size={18} /><span>{success}</span></div>}

                {/* Stats */}
                <div className="recruiter-stats">
                    <div className="stat-card">
                        <div className="stat-icon primary">
                            <Briefcase size={24} />
                        </div>
                        <div className="stat-content">
                            <span className="stat-value">{stats.totalJobs}</span>
                            <span className="stat-label">Total Jobs</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon success">
                            <Users size={24} />
                        </div>
                        <div className="stat-content">
                            <span className="stat-value">{stats.totalApplicants}</span>
                            <span className="stat-label">Total Applicants</span>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon warning">
                            <Eye size={24} />
                        </div>
                        <div className="stat-content">
                            <span className="stat-value">{stats.activeJobs}</span>
                            <span className="stat-label">Active Jobs</span>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <Loader2 size={40} className="animate-spin" />
                        <p>Loading your jobs...</p>
                    </div>
                ) : (
                    <div className="recruiter-layout">
                        {/* Jobs List */}
                        <div className="jobs-panel">
                            <h2 className="panel-title">Your Job Postings</h2>
                            {jobs.length === 0 ? (
                                <div className="empty-state small">
                                    <Briefcase size={32} />
                                    <p>No jobs posted yet</p>
                                </div>
                            ) : (
                                <div className="recruiter-jobs-list">
                                    {jobs.map((job) => (
                                        <div
                                            key={job._id}
                                            className={`recruiter-job-card ${selectedJob?._id === job._id ? 'active' : ''}`}
                                            onClick={() => handleJobSelect(job)}
                                        >
                                            <div className="rjob-header">
                                                <h3>{job.title}</h3>
                                                <span className={`status-badge ${job.status === 'active' ? 'success' : 'pending'}`}>
                                                    {job.status || 'Active'}
                                                </span>
                                            </div>
                                            <div className="rjob-meta">
                                                <span><MapPin size={14} />{job.location || 'Remote'}</span>
                                                <span><Users size={14} />{job.applicant_count || 0} applicants</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Applicants Panel */}
                        <div className="applicants-panel card">
                            {selectedJob ? (
                                <>
                                    <div className="applicants-header">
                                        <h2>{selectedJob.title}</h2>
                                        <p>{applicants.length} Applicants</p>
                                    </div>

                                    {loadingApplicants ? (
                                        <div className="loading-container small">
                                            <Loader2 size={24} className="animate-spin" />
                                        </div>
                                    ) : applicants.length === 0 ? (
                                        <div className="empty-state small">
                                            <Users size={32} />
                                            <p>No applicants yet</p>
                                        </div>
                                    ) : (
                                        <div className="applicants-list">
                                            {applicants.map((applicant) => (
                                                <div key={applicant._id} className="applicant-card">
                                                    <div className="applicant-header">
                                                        <div className="applicant-avatar">
                                                            <User size={20} />
                                                        </div>
                                                        <div className="applicant-info">
                                                            <h4>{applicant.name || 'Applicant'}</h4>
                                                            <p>{applicant.email}</p>
                                                        </div>
                                                        <span className={`status-badge ${applicant.status?.toLowerCase() === 'accepted' ? 'success' : applicant.status?.toLowerCase() === 'rejected' ? 'danger' : 'pending'}`}>
                                                            {applicant.status || 'Pending'}
                                                        </span>
                                                    </div>

                                                    <div className="applicant-meta">
                                                        <span><Clock size={14} />Applied {applicant.applied_date || 'Recently'}</span>
                                                        {applicant.resume_score && (
                                                            <span><FileText size={14} />Score: {applicant.resume_score}%</span>
                                                        )}
                                                    </div>

                                                    {applicant.skills && applicant.skills.length > 0 && (
                                                        <div className="applicant-skills">
                                                            {applicant.skills.slice(0, 5).map((skill, i) => (
                                                                <span key={i} className="skill-tag small">{skill}</span>
                                                            ))}
                                                        </div>
                                                    )}

                                                    <div className="applicant-actions">
                                                        <button
                                                            onClick={() => updateApplicationStatus(applicant._id, 'Accepted')}
                                                            className="btn btn-success btn-sm"
                                                            disabled={applicant.status === 'Accepted'}
                                                        >
                                                            <CheckCircle size={16} />
                                                            Accept
                                                        </button>
                                                        <button
                                                            onClick={() => updateApplicationStatus(applicant._id, 'Rejected')}
                                                            className="btn btn-danger btn-sm"
                                                            disabled={applicant.status === 'Rejected'}
                                                        >
                                                            <XCircle size={16} />
                                                            Reject
                                                        </button>
                                                        <button
                                                            onClick={() => updateApplicationStatus(applicant._id, 'Interview')}
                                                            className="btn btn-secondary btn-sm"
                                                        >
                                                            <Calendar size={16} />
                                                            Interview
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="empty-state">
                                    <Briefcase size={48} />
                                    <h3>Select a job</h3>
                                    <p>Click on a job to view applicants</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Post Job Modal */}
                {showJobForm && (
                    <div className="modal-overlay" onClick={() => setShowJobForm(false)}>
                        <div className="modal large" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <h2>Post New Job</h2>
                                <button onClick={() => setShowJobForm(false)} className="modal-close">
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmitJob}>
                                <div className="modal-body">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Job Title *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="e.g., Senior Software Engineer"
                                                value={jobForm.title}
                                                onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Company *</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Company name"
                                                value={jobForm.company}
                                                onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label className="form-label">Location</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="e.g., New York, NY or Remote"
                                                value={jobForm.location}
                                                onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Job Type</label>
                                            <select
                                                className="form-control"
                                                value={jobForm.job_type}
                                                onChange={(e) => setJobForm({ ...jobForm, job_type: e.target.value })}
                                            >
                                                <option value="Full-time">Full-time</option>
                                                <option value="Part-time">Part-time</option>
                                                <option value="Contract">Contract</option>
                                                <option value="Internship">Internship</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Salary Range</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="e.g., $80,000 - $120,000"
                                            value={jobForm.salary}
                                            onChange={(e) => setJobForm({ ...jobForm, salary: e.target.value })}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Job Description *</label>
                                        <textarea
                                            className="form-control"
                                            rows={4}
                                            placeholder="Describe the role, responsibilities, and what you're looking for..."
                                            value={jobForm.description}
                                            onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Requirements (one per line)</label>
                                        <textarea
                                            className="form-control"
                                            rows={3}
                                            placeholder="Bachelor's degree in Computer Science&#10;3+ years of experience&#10;Strong communication skills"
                                            value={jobForm.requirements}
                                            onChange={(e) => setJobForm({ ...jobForm, requirements: e.target.value })}
                                        />
                                    </div>

                                    <div className="form-group">
                                        <label className="form-label">Required Skills (comma separated)</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="React, Node.js, Python, AWS"
                                            value={jobForm.skills}
                                            onChange={(e) => setJobForm({ ...jobForm, skills: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="modal-footer">
                                    <button type="button" onClick={() => setShowJobForm(false)} className="btn btn-secondary">
                                        Cancel
                                    </button>
                                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                                        {submitting ? (
                                            <>
                                                <Loader2 size={18} className="animate-spin" />
                                                <span>Posting...</span>
                                            </>
                                        ) : (
                                            <>
                                                <Plus size={18} />
                                                <span>Post Job</span>
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default RecruiterDashboard;
