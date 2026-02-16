import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { resumeAPI, interviewAPI, analyticsAPI } from '../services/api';
import {
    FileText, FileEdit, Mic, Users, Map, BarChart3,
    Briefcase, ClipboardList, Target, Zap
} from 'lucide-react';
import '../styles/Dashboard.css';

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

    const quickActions = [
        { path: '/resume-analyzer', label: 'Analyze Resume', icon: FileText, color: 'blue', desc: 'Get ATS score & feedback' },
        { path: '/resume-builder', label: 'Build Resume', icon: FileEdit, color: 'purple', desc: 'Create ATS-friendly resume' },
        { path: '/mock-interview', label: 'Mock Interview', icon: Mic, color: 'emerald', desc: 'Practice with AI interviewer' },
        { path: '/career-twin', label: 'Career Twin', icon: Users, color: 'amber', desc: 'Find your career match' },
        { path: '/career-path', label: 'Career Path', icon: Map, color: 'rose', desc: 'Generate learning roadmap' },
        { path: '/jobs', label: 'Browse Jobs', icon: Briefcase, color: 'cyan', desc: 'Find matching opportunities' },
        { path: '/my-applications', label: 'Applications', icon: ClipboardList, color: 'indigo', desc: 'Track your applications' },
        { path: '/analytics', label: 'Analytics', icon: BarChart3, color: 'teal', desc: 'View your progress' },
    ];

    if (loading) {
        return (
            <div className="page-wrapper">
                <div className="container">
                    <div className="loading-container">
                        <div className="orbit-loader">
                            <div className="orbit-ring"></div>
                            <div className="orbit-core"></div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="dashboard">
                    {/* Welcome Section */}
                    <div className="welcome-section">
                        <div className="welcome-content">
                            <h1 className="welcome-title">
                                Welcome back, <span className="gradient-text">{user?.full_name?.split(' ')[0]}</span>!
                            </h1>
                            <p className="welcome-subtitle">
                                Ready to take your career to the next level? Let's make progress today.
                            </p>
                        </div>
                        <div className="welcome-illustration">
                            <div className="illustration-orb"></div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-icon blue">
                                <FileText size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-value">{stats?.analytics?.total_resumes || 0}</p>
                                <p className="stat-label">Resumes Created</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon emerald">
                                <Target size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-value">{stats?.analytics?.latest_ats_score || 0}</p>
                                <p className="stat-label">Latest ATS Score</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon purple">
                                <Mic size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-value">{stats?.analytics?.total_interviews || 0}</p>
                                <p className="stat-label">Mock Interviews</p>
                            </div>
                        </div>

                        <div className="stat-card">
                            <div className="stat-icon amber">
                                <Zap size={24} />
                            </div>
                            <div className="stat-content">
                                <p className="stat-value">{stats?.analytics?.total_skills || 0}</p>
                                <p className="stat-label">Skills Tracked</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <section className="dashboard-section">
                        <div className="section-header">
                            <h2 className="section-title">Quick Actions</h2>
                            <p className="section-description">Jump right into what you need</p>
                        </div>
                        <div className="actions-grid">
                            {quickActions.map((action) => (
                                <Link key={action.path} to={action.path} className={`action-card ${action.color}`}>
                                    <div className="action-icon">
                                        <action.icon size={28} />
                                    </div>
                                    <div className="action-content">
                                        <h3 className="action-title">{action.label}</h3>
                                        <p className="action-desc">{action.desc}</p>
                                    </div>
                                    <div className="action-arrow">→</div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Recent Activity */}
                    <div className="activity-grid">
                        <section className="dashboard-section">
                            <div className="section-header">
                                <h2 className="section-title">Recent Resumes</h2>
                            </div>
                            {stats?.recentResumes?.length > 0 ? (
                                <div className="activity-list">
                                    {stats.recentResumes.map((resume) => (
                                        <div key={resume.id} className="activity-item">
                                            <div className="activity-icon">
                                                <FileText size={18} />
                                            </div>
                                            <div className="activity-info">
                                                <p className="activity-title">Resume v{resume.version}</p>
                                                <p className="activity-date">
                                                    {new Date(resume.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            {resume.analysis_result && (
                                                <div className="activity-score">
                                                    <span className="score-value">{resume.analysis_result.ats_score}</span>
                                                    <span className="score-label">ATS</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="empty-state-small">
                                    <p>No resumes yet. Create your first one!</p>
                                    <Link to="/resume-builder" className="btn btn-primary btn-sm">Create Resume</Link>
                                </div>
                            )}
                        </section>

                        <section className="dashboard-section">
                            <div className="section-header">
                                <h2 className="section-title">Recent Interviews</h2>
                            </div>
                            {stats?.recentInterviews?.length > 0 ? (
                                <div className="activity-list">
                                    {stats.recentInterviews.map((interview) => (
                                        <div key={interview.id} className="activity-item">
                                            <div className="activity-icon purple">
                                                <Mic size={18} />
                                            </div>
                                            <div className="activity-info">
                                                <p className="activity-title">{interview.role}</p>
                                                <p className="activity-date">
                                                    {new Date(interview.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                            {interview.completed && (
                                                <div className="activity-score">
                                                    <span className="score-value">{Math.round(interview.overall_score)}</span>
                                                    <span className="score-label">Score</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="empty-state-small">
                                    <p>No interviews yet. Practice now!</p>
                                    <Link to="/mock-interview" className="btn btn-primary btn-sm">Start Interview</Link>
                                </div>
                            )}
                        </section>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
