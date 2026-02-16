import React, { useState, useEffect } from 'react';
import { jobsAPI } from '../services/api';
import {
    Briefcase, Clock, MapPin, Building, CheckCircle, XCircle,
    Loader2, ChevronRight, AlertCircle, Calendar, TrendingUp,
    FileText, Send
} from 'lucide-react';
import '../styles/MyApplications.css';

// Dummy applications data for fallback
const DUMMY_APPLICATIONS = [
    {
        _id: 'app1',
        job_title: 'Senior Full Stack Developer',
        company_name: 'TechCorp Solutions',
        location: 'San Francisco, CA',
        status: 'Interview',
        applied_date: '2024-02-10',
        reviewed_date: '2024-02-12',
        interview_date: '2024-02-20',
        job_description: 'Building scalable web applications and designing RESTful APIs for enterprise clients.',
        feedback: 'Great technical skills! We would like to schedule a technical interview.'
    },
    {
        _id: 'app2',
        job_title: 'Machine Learning Engineer',
        company_name: 'AI Innovations Inc',
        location: 'Remote',
        status: 'Pending',
        applied_date: '2024-02-14',
        job_description: 'Developing cutting-edge machine learning models for natural language processing applications.'
    },
    {
        _id: 'app3',
        job_title: 'Frontend Developer',
        company_name: 'Creative Digital Agency',
        location: 'New York, NY',
        status: 'Reviewed',
        applied_date: '2024-02-08',
        reviewed_date: '2024-02-11',
        job_description: 'Creating beautiful and responsive user interfaces using React and modern CSS frameworks.'
    },
    {
        _id: 'app4',
        job_title: 'DevOps Engineer',
        company_name: 'CloudScale Systems',
        location: 'Austin, TX',
        status: 'Accepted',
        applied_date: '2024-01-25',
        reviewed_date: '2024-01-28',
        interview_date: '2024-02-05',
        decision_date: '2024-02-08',
        job_description: 'Managing cloud infrastructure and implementing CI/CD pipelines for production systems.',
        feedback: 'Congratulations! We are pleased to offer you the position. HR will contact you shortly.'
    },
    {
        _id: 'app5',
        job_title: 'Data Scientist',
        company_name: 'Analytics Pro',
        location: 'Boston, MA',
        status: 'Rejected',
        applied_date: '2024-01-20',
        reviewed_date: '2024-01-25',
        decision_date: '2024-01-28',
        job_description: 'Deriving insights from large datasets and building predictive models.',
        feedback: 'Thank you for your interest. We have decided to move forward with other candidates who more closely match our current requirements.'
    },
    {
        _id: 'app6',
        job_title: 'Backend Developer',
        company_name: 'Fintech Solutions',
        location: 'Chicago, IL',
        status: 'Pending',
        applied_date: '2024-02-15',
        job_description: 'Building robust APIs and microservices for financial platform.'
    }
];

function MyApplications() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [selectedApp, setSelectedApp] = useState(null);

    const statusFilters = [
        { id: 'all', label: 'All' },
        { id: 'pending', label: 'Pending' },
        { id: 'reviewed', label: 'Reviewed' },
        { id: 'interview', label: 'Interview' },
        { id: 'accepted', label: 'Accepted' },
        { id: 'rejected', label: 'Rejected' },
    ];

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const response = await jobsAPI.getMyApplications();
            const fetchedApps = response.data.applications || [];
            if (fetchedApps.length === 0) {
                setApplications(DUMMY_APPLICATIONS);
            } else {
                setApplications(fetchedApps);
            }
        } catch (err) {
            console.log('Using dummy applications data');
            setApplications(DUMMY_APPLICATIONS);
        } finally {
            setLoading(false);
        }
    };

    const getFilteredApplications = () => {
        if (filter === 'all') return applications;
        return applications.filter(app => app.status?.toLowerCase() === filter);
    };

    const getStatusCounts = () => {
        const counts = { all: applications.length };
        statusFilters.forEach(f => {
            if (f.id !== 'all') {
                counts[f.id] = applications.filter(app => app.status?.toLowerCase() === f.id).length;
            }
        });
        return counts;
    };

    const statusCounts = getStatusCounts();

    const getStatusIcon = (status) => {
        switch (status?.toLowerCase()) {
            case 'accepted': return <CheckCircle size={16} />;
            case 'rejected': return <XCircle size={16} />;
            case 'interview': return <Calendar size={16} />;
            case 'reviewed': return <FileText size={16} />;
            default: return <Clock size={16} />;
        }
    };

    const getStatusClass = (status) => {
        switch (status?.toLowerCase()) {
            case 'accepted': return 'success';
            case 'rejected': return 'danger';
            case 'interview': return 'info';
            case 'reviewed': return 'warning';
            default: return 'pending';
        }
    };

    // Stats calculations
    const stats = {
        total: applications.length,
        pending: applications.filter(a => a.status?.toLowerCase() === 'pending').length,
        interviews: applications.filter(a => a.status?.toLowerCase() === 'interview').length,
        accepted: applications.filter(a => a.status?.toLowerCase() === 'accepted').length
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <div>
                        <h1 className="page-title">My Applications</h1>
                        <p className="page-description">Track the status of your job applications</p>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="applications-stats">
                    <div className="app-stat-card">
                        <div className="app-stat-icon total">
                            <Send size={20} />
                        </div>
                        <div className="app-stat-info">
                            <span className="app-stat-value">{stats.total}</span>
                            <span className="app-stat-label">Total Applied</span>
                        </div>
                    </div>
                    <div className="app-stat-card">
                        <div className="app-stat-icon pending">
                            <Clock size={20} />
                        </div>
                        <div className="app-stat-info">
                            <span className="app-stat-value">{stats.pending}</span>
                            <span className="app-stat-label">Pending</span>
                        </div>
                    </div>
                    <div className="app-stat-card">
                        <div className="app-stat-icon interview">
                            <Calendar size={20} />
                        </div>
                        <div className="app-stat-info">
                            <span className="app-stat-value">{stats.interviews}</span>
                            <span className="app-stat-label">Interviews</span>
                        </div>
                    </div>
                    <div className="app-stat-card">
                        <div className="app-stat-icon accepted">
                            <CheckCircle size={20} />
                        </div>
                        <div className="app-stat-info">
                            <span className="app-stat-value">{stats.accepted}</span>
                            <span className="app-stat-label">Accepted</span>
                        </div>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="filter-tabs">
                    {statusFilters.map((f) => (
                        <button
                            key={f.id}
                            onClick={() => setFilter(f.id)}
                            className={`filter-tab ${filter === f.id ? 'active' : ''}`}
                        >
                            {f.label}
                            <span className="filter-count">{statusCounts[f.id] || 0}</span>
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="loading-container">
                        <Loader2 size={40} className="animate-spin" />
                        <p>Loading your applications...</p>
                    </div>
                ) : (
                    <div className="applications-layout">
                        {getFilteredApplications().length === 0 ? (
                            <div className="empty-state">
                                <Briefcase size={48} />
                                <h3>No applications found</h3>
                                <p>
                                    {filter === 'all'
                                        ? "You haven't applied to any jobs yet"
                                        : `No applications with status "${filter}"`}
                                </p>
                            </div>
                        ) : (
                            <>
                                {/* Applications List */}
                                <div className="applications-list">
                                    {getFilteredApplications().map((app) => (
                                        <div
                                            key={app._id}
                                            className={`application-card ${selectedApp?._id === app._id ? 'active' : ''}`}
                                            onClick={() => setSelectedApp(app)}
                                        >
                                            <div className="app-card-header">
                                                <div className="company-logo">
                                                    <Building size={24} />
                                                </div>
                                                <div className="app-card-info">
                                                    <h3 className="job-title">{app.job_title || 'Job Title'}</h3>
                                                    <p className="company-name">{app.company_name || 'Company'}</p>
                                                </div>
                                                <span className={`status-badge ${getStatusClass(app.status)}`}>
                                                    {getStatusIcon(app.status)}
                                                    {app.status || 'Pending'}
                                                </span>
                                            </div>

                                            <div className="app-meta">
                                                <span className="meta-item">
                                                    <MapPin size={14} />
                                                    {app.location || 'Remote'}
                                                </span>
                                                <span className="meta-item">
                                                    <Clock size={14} />
                                                    Applied {app.applied_date ? new Date(app.applied_date).toLocaleDateString() : 'Recently'}
                                                </span>
                                            </div>

                                            <div className="app-card-footer">
                                                <ChevronRight size={18} className="chevron" />
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Application Details */}
                                {selectedApp ? (
                                    <div className="application-details card">
                                        <div className="details-header">
                                            <div className="company-logo large">
                                                <Building size={32} />
                                            </div>
                                            <div>
                                                <h2>{selectedApp.job_title || 'Job Title'}</h2>
                                                <p className="company-name">{selectedApp.company_name || 'Company'}</p>
                                            </div>
                                        </div>

                                        <div className={`status-banner ${getStatusClass(selectedApp.status)}`}>
                                            {getStatusIcon(selectedApp.status)}
                                            <span>Status: {selectedApp.status || 'Pending'}</span>
                                        </div>

                                        <div className="details-section">
                                            <h3>Application Timeline</h3>
                                            <div className="timeline">
                                                <div className="timeline-item completed">
                                                    <div className="timeline-dot"></div>
                                                    <div className="timeline-content">
                                                        <span className="timeline-title">Application Submitted</span>
                                                        <span className="timeline-date">
                                                            {selectedApp.applied_date ? new Date(selectedApp.applied_date).toLocaleDateString() : 'Recently'}
                                                        </span>
                                                    </div>
                                                </div>
                                                {selectedApp.reviewed_date && (
                                                    <div className="timeline-item completed">
                                                        <div className="timeline-dot"></div>
                                                        <div className="timeline-content">
                                                            <span className="timeline-title">Application Reviewed</span>
                                                            <span className="timeline-date">
                                                                {new Date(selectedApp.reviewed_date).toLocaleDateString()}
                                                            </span>
                                                        </div>
                                                    </div>
                                                )}
                                                {selectedApp.interview_date && (
                                                    <div className="timeline-item completed">
                                                        <div className="timeline-dot"></div>
                                                        <div className="timeline-content">
                                                            <span className="timeline-title">Interview Scheduled</span>
                                                            <span className="timeline-date">
                                                                {new Date(selectedApp.interview_date).toLocaleDateString()}
                                                            </span>
                                                        </div>
                                                    </div>
                                                )}
                                                {selectedApp.decision_date && (
                                                    <div className={`timeline-item completed ${getStatusClass(selectedApp.status)}`}>
                                                        <div className="timeline-dot"></div>
                                                        <div className="timeline-content">
                                                            <span className="timeline-title">Decision Made</span>
                                                            <span className="timeline-date">
                                                                {new Date(selectedApp.decision_date).toLocaleDateString()}
                                                            </span>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {selectedApp.feedback && (
                                            <div className="details-section">
                                                <h3>Recruiter Feedback</h3>
                                                <div className={`feedback-box ${getStatusClass(selectedApp.status)}`}>
                                                    <AlertCircle size={18} />
                                                    <p>{selectedApp.feedback}</p>
                                                </div>
                                            </div>
                                        )}

                                        {selectedApp.job_description && (
                                            <div className="details-section">
                                                <h3>Job Description</h3>
                                                <p className="job-description">{selectedApp.job_description}</p>
                                            </div>
                                        )}

                                        <div className="details-section">
                                            <h3>Location</h3>
                                            <div className="location-info">
                                                <MapPin size={18} />
                                                <span>{selectedApp.location || 'Remote'}</span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="details-placeholder card">
                                        <div className="placeholder-icon">
                                            <Briefcase size={48} />
                                        </div>
                                        <h3>Select an application</h3>
                                        <p>Click on an application to view details and track progress</p>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MyApplications;
