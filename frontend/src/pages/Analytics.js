import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';
import {
    LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
    TrendingUp, Award, Briefcase, FileText, Target, Clock,
    Loader2, RefreshCw, Users, CheckCircle
} from 'lucide-react';
import '../styles/Analytics.css';

// Dummy analytics data
const DUMMY_ANALYTICS = {
    total_resumes: 5,
    average_score: 78,
    applications_count: 12,
    interviews_completed: 4,
    score_history: [
        { date: 'Jan', score: 65 },
        { date: 'Feb', score: 72 },
        { date: 'Mar', score: 68 },
        { date: 'Apr', score: 75 },
        { date: 'May', score: 82 },
        { date: 'Jun', score: 78 }
    ],
    skills_breakdown: [
        { skill: 'JavaScript', count: 45 },
        { skill: 'Python', count: 38 },
        { skill: 'React', count: 35 },
        { skill: 'Node.js', count: 28 },
        { skill: 'SQL', count: 22 },
        { skill: 'AWS', count: 18 }
    ],
    application_status: [
        { status: 'Pending', count: 4 },
        { status: 'Reviewed', count: 3 },
        { status: 'Interview', count: 2 },
        { status: 'Accepted', count: 2 },
        { status: 'Rejected', count: 1 }
    ],
    interview_scores: [
        { date: 'Week 1', score: 72 },
        { date: 'Week 2', score: 78 },
        { date: 'Week 3', score: 85 },
        { date: 'Week 4', score: 82 },
        { date: 'Week 5', score: 88 },
        { date: 'Week 6', score: 91 }
    ],
    recent_activity: [
        { type: 'resume', description: 'Analyzed resume for Software Developer position', time: '2 hours ago' },
        { type: 'application', description: 'Applied to TechCorp Solutions - Full Stack Developer', time: '1 day ago' },
        { type: 'interview', description: 'Completed mock interview for Data Science role', time: '2 days ago' },
        { type: 'resume', description: 'Updated resume with new project experience', time: '3 days ago' },
        { type: 'application', description: 'Applied to AI Innovations Inc - ML Engineer', time: '4 days ago' }
    ]
};

function Analytics() {
    const [loading, setLoading] = useState(true);
    const [analytics, setAnalytics] = useState(null);
    const [error, setError] = useState('');

    const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const fetchAnalytics = async () => {
        setLoading(true);
        try {
            const response = await analyticsAPI.getDashboard();
            const data = response.data;
            // Use API data if available, otherwise use dummy data
            if (data && (data.total_resumes || data.applications_count)) {
                setAnalytics({
                    ...DUMMY_ANALYTICS,
                    ...data,
                    score_history: data.score_history?.length ? data.score_history : DUMMY_ANALYTICS.score_history,
                    skills_breakdown: data.skills_breakdown?.length ? data.skills_breakdown : DUMMY_ANALYTICS.skills_breakdown,
                    application_status: data.application_status?.length ? data.application_status : DUMMY_ANALYTICS.application_status,
                    interview_scores: data.interview_scores?.length ? data.interview_scores : DUMMY_ANALYTICS.interview_scores,
                    recent_activity: data.recent_activity?.length ? data.recent_activity : DUMMY_ANALYTICS.recent_activity
                });
            } else {
                setAnalytics(DUMMY_ANALYTICS);
            }
        } catch (err) {
            console.log('Using dummy analytics data');
            setAnalytics(DUMMY_ANALYTICS);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="page-wrapper">
                <div className="loading-container">
                    <Loader2 size={40} className="animate-spin" />
                    <p>Loading your analytics...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <div>
                        <h1 className="page-title">Career Analytics</h1>
                        <p className="page-description">Track your progress and gain insights</p>
                    </div>
                    <button onClick={fetchAnalytics} className="btn btn-secondary">
                        <RefreshCw size={18} />
                        <span>Refresh</span>
                    </button>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        <span>{error}</span>
                    </div>
                )}

                {analytics && (
                    <>
                        {/* Overview Stats */}
                        <div className="analytics-stats">
                            <div className="stat-card primary">
                                <div className="stat-icon">
                                    <FileText size={24} />
                                </div>
                                <div className="stat-content">
                                    <span className="stat-value">{analytics.total_resumes || 0}</span>
                                    <span className="stat-label">Resumes Analyzed</span>
                                </div>
                            </div>
                            <div className="stat-card success">
                                <div className="stat-icon">
                                    <Award size={24} />
                                </div>
                                <div className="stat-content">
                                    <span className="stat-value">{analytics.average_score || 0}%</span>
                                    <span className="stat-label">Average ATS Score</span>
                                </div>
                            </div>
                            <div className="stat-card warning">
                                <div className="stat-icon">
                                    <Briefcase size={24} />
                                </div>
                                <div className="stat-content">
                                    <span className="stat-value">{analytics.applications_count || 0}</span>
                                    <span className="stat-label">Jobs Applied</span>
                                </div>
                            </div>
                            <div className="stat-card info">
                                <div className="stat-icon">
                                    <Target size={24} />
                                </div>
                                <div className="stat-content">
                                    <span className="stat-value">{analytics.interviews_completed || 0}</span>
                                    <span className="stat-label">Mock Interviews</span>
                                </div>
                            </div>
                        </div>

                        {/* Charts Row */}
                        <div className="charts-grid">
                            {/* Score Trend */}
                            <div className="card chart-card">
                                <h2 className="card-title">
                                    <TrendingUp size={20} />
                                    Score Trend Over Time
                                </h2>
                                <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={300}>
                                        <AreaChart data={analytics.score_history || []}>
                                            <defs>
                                                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                            <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                                            <YAxis stroke="#6b7280" fontSize={12} domain={[0, 100]} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: '#fff',
                                                    border: '1px solid #e5e7eb',
                                                    borderRadius: '8px',
                                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                                }}
                                                formatter={(value) => [`${value}%`, 'Score']}
                                            />
                                            <Area
                                                type="monotone"
                                                dataKey="score"
                                                stroke="#6366f1"
                                                strokeWidth={3}
                                                fillOpacity={1}
                                                fill="url(#colorScore)"
                                            />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Skills Distribution */}
                            <div className="card chart-card">
                                <h2 className="card-title">
                                    <Award size={20} />
                                    Skills Distribution
                                </h2>
                                <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={300}>
                                        <PieChart>
                                            <Pie
                                                data={analytics.skills_breakdown || []}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={70}
                                                outerRadius={110}
                                                paddingAngle={3}
                                                dataKey="count"
                                                nameKey="skill"
                                                label={({ skill, percent }) => `${skill} ${(percent * 100).toFixed(0)}%`}
                                                labelLine={{ stroke: '#6b7280', strokeWidth: 1 }}
                                            >
                                                {(analytics.skills_breakdown || []).map((entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={COLORS[index % COLORS.length]}
                                                        stroke="none"
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: '#fff',
                                                    border: '1px solid #e5e7eb',
                                                    borderRadius: '8px',
                                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                                }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>

                        {/* Second Row */}
                        <div className="charts-grid">
                            {/* Application Status */}
                            <div className="card chart-card">
                                <h2 className="card-title">
                                    <Briefcase size={20} />
                                    Application Status
                                </h2>
                                <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={280}>
                                        <BarChart data={analytics.application_status || []} barCategoryGap="20%">
                                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                                            <XAxis dataKey="status" stroke="#6b7280" fontSize={12} tickLine={false} />
                                            <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: '#fff',
                                                    border: '1px solid #e5e7eb',
                                                    borderRadius: '8px',
                                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                                }}
                                                formatter={(value) => [value, 'Applications']}
                                            />
                                            <Bar
                                                dataKey="count"
                                                fill="#6366f1"
                                                radius={[6, 6, 0, 0]}
                                                maxBarSize={50}
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Interview Performance */}
                            <div className="card chart-card">
                                <h2 className="card-title">
                                    <Target size={20} />
                                    Interview Performance
                                </h2>
                                <div className="chart-container">
                                    <ResponsiveContainer width="100%" height={280}>
                                        <LineChart data={analytics.interview_scores || []}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                            <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
                                            <YAxis stroke="#6b7280" fontSize={12} domain={[0, 100]} />
                                            <Tooltip
                                                contentStyle={{
                                                    backgroundColor: '#fff',
                                                    border: '1px solid #e5e7eb',
                                                    borderRadius: '8px',
                                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                                                }}
                                                formatter={(value) => [`${value}%`, 'Score']}
                                            />
                                            <Legend />
                                            <Line
                                                type="monotone"
                                                dataKey="score"
                                                name="Interview Score"
                                                stroke="#22c55e"
                                                strokeWidth={3}
                                                dot={{ r: 5, fill: '#22c55e', strokeWidth: 2, stroke: '#fff' }}
                                                activeDot={{ r: 7, fill: '#22c55e', strokeWidth: 2, stroke: '#fff' }}
                                            />
                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>

                        {/* Activity Timeline */}
                        {analytics.recent_activity && analytics.recent_activity.length > 0 && (
                            <div className="card">
                                <h2 className="card-title">
                                    <Clock size={20} />
                                    Recent Activity
                                </h2>
                                <div className="activity-list">
                                    {analytics.recent_activity.map((activity, index) => (
                                        <div key={index} className="activity-item">
                                            <div className={`activity-dot ${activity.type}`}></div>
                                            <div className="activity-content">
                                                <p className="activity-text">{activity.description}</p>
                                                <span className="activity-time">{activity.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

export default Analytics;
