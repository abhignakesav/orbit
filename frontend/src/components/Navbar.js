import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    Menu, X, Home, FileText, FileEdit, Mic, Users, Map,
    BarChart3, Briefcase, ClipboardList, Building2, LogOut
} from 'lucide-react';
import '../styles/Navbar.css';

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isRecruiter = user?.role === 'recruiter';

    const navLinks = isRecruiter ? [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/recruiter', label: 'Manage Jobs', icon: Building2 },
        { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    ] : [
        { path: '/dashboard', label: 'Dashboard', icon: Home },
        { path: '/resume-analyzer', label: 'Analyzer', icon: FileText },
        { path: '/resume-builder', label: 'Builder', icon: FileEdit },
        { path: '/mock-interview', label: 'Interview', icon: Mic },
        { path: '/career-twin', label: 'Career Twin', icon: Users },
        { path: '/career-path', label: 'Career Path', icon: Map },
        { path: '/analytics', label: 'Analytics', icon: BarChart3 },
        { path: '/jobs', label: 'Jobs', icon: Briefcase },
        { path: '/my-applications', label: 'Applications', icon: ClipboardList },
    ];

    if (!isAuthenticated) {
        return (
            <nav className="navbar navbar-auth">
                <div className="navbar-container">
                    <Link to="/" className="navbar-brand">
                        <div className="brand-icon">
                            <div className="orbit-icon"></div>
                        </div>
                        <span className="brand-text">ORBIT</span>
                    </Link>
                    <div className="navbar-auth-links">
                        <Link to="/login" className="btn btn-ghost">Login</Link>
                        <Link to="/signup" className="btn btn-primary">Get Started</Link>
                    </div>
                </div>
            </nav>
        );
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/dashboard" className="navbar-brand">
                    <div className="brand-icon">
                        <div className="orbit-icon"></div>
                    </div>
                    <span className="brand-text">ORBIT</span>
                </Link>

                <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    <div className="navbar-links">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <link.icon size={18} />
                                <span>{link.label}</span>
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="navbar-actions">
                    <div className="profile-dropdown">
                        <button
                            className="profile-button"
                            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                        >
                            <div className="profile-avatar">
                                {user?.full_name?.charAt(0) || 'U'}
                            </div>
                            <span className="profile-name">{user?.full_name?.split(' ')[0]}</span>
                        </button>

                        {profileDropdownOpen && (
                            <div className="dropdown-menu">
                                <div className="dropdown-header">
                                    <p className="dropdown-name">{user?.full_name}</p>
                                    <p className="dropdown-email">{user?.email}</p>
                                    <span className="dropdown-role">{user?.role === 'recruiter' ? 'Recruiter' : 'Job Seeker'}</span>
                                </div>
                                <div className="dropdown-divider"></div>
                                <button className="dropdown-item" onClick={handleLogout}>
                                    <LogOut size={16} />
                                    <span>Logout</span>
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        className="mobile-menu-toggle"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
