import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, Briefcase, ArrowRight, Loader2 } from 'lucide-react';
import '../styles/Auth.css';

function Signup() {
    const navigate = useNavigate();
    const { signup, isAuthenticated } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        full_name: '',
        role: 'user',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated) navigate('/dashboard');
    }, [isAuthenticated, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            setLoading(false);
            return;
        }

        try {
            await signup(formData.email, formData.password, formData.full_name, formData.role);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.detail || 'Signup failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-background">
                <div className="auth-gradient-1"></div>
                <div className="auth-gradient-2"></div>
            </div>

            <div className="auth-container">
                <div className="auth-card">
                    <div className="auth-header">
                        <Link to="/" className="auth-logo">
                            <div className="logo-icon">
                                <div className="orbit-symbol"></div>
                            </div>
                            <span className="logo-text">ORBIT</span>
                        </Link>
                        <h1 className="auth-title">Create your account</h1>
                        <p className="auth-subtitle">Start your career enhancement journey today</p>
                    </div>

                    {error && (
                        <div className="alert alert-danger">
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label className="form-label">Full Name</label>
                            <div className="input-with-icon">
                                <User size={18} className="input-icon" />
                                <input
                                    type="text"
                                    name="full_name"
                                    className="form-control"
                                    placeholder="John Doe"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <div className="input-with-icon">
                                <Mail size={18} className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div className="input-with-icon">
                                <Lock size={18} className="input-icon" />
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control"
                                    placeholder="Min. 6 characters"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">I am a</label>
                            <div className="role-selector">
                                <label className={`role-option ${formData.role === 'user' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="user"
                                        checked={formData.role === 'user'}
                                        onChange={handleChange}
                                    />
                                    <User size={20} />
                                    <span>Job Seeker</span>
                                </label>
                                <label className={`role-option ${formData.role === 'recruiter' ? 'active' : ''}`}>
                                    <input
                                        type="radio"
                                        name="role"
                                        value="recruiter"
                                        checked={formData.role === 'recruiter'}
                                        onChange={handleChange}
                                    />
                                    <Briefcase size={20} />
                                    <span>Recruiter</span>
                                </label>
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader2 size={20} className="animate-spin" />
                                    <span>Creating account...</span>
                                </>
                            ) : (
                                <>
                                    <span>Create Account</span>
                                    <ArrowRight size={20} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="auth-footer">
                        <p>
                            Already have an account?{' '}
                            <Link to="/login" className="auth-link">Sign in</Link>
                        </p>
                    </div>
                </div>

                <div className="auth-features">
                    <h2>Why Choose ORBIT?</h2>
                    <ul className="feature-list">
                        <li>
                            <span className="feature-icon">🤖</span>
                            <span>Powered by Google Gemini AI</span>
                        </li>
                        <li>
                            <span className="feature-icon">📊</span>
                            <span>Real ATS scoring algorithms</span>
                        </li>
                        <li>
                            <span className="feature-icon">🎯</span>
                            <span>Career twin matching system</span>
                        </li>
                        <li>
                            <span className="feature-icon">📈</span>
                            <span>Progress tracking & analytics</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Signup;
