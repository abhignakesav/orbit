import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  if (!isAuthenticated) {
    return (
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <Link to="/" className="navbar-brand">
              ORBIT
            </Link>
            <div className="navbar-links">
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/signup" className="btn btn-primary btn-sm">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/dashboard" className="navbar-brand">
            ORBIT
          </Link>

          <button className="navbar-toggle" onClick={toggleMenu}>
            ☰
          </button>

          <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            <div className="navbar-links">
              <Link to="/dashboard" className="nav-link">
                Dashboard
              </Link>
              <Link to="/resume-analyzer" className="nav-link">
                Resume Analyzer
              </Link>
              <Link to="/resume-builder" className="nav-link">
                Resume Builder
              </Link>
              <Link to="/mock-interview" className="nav-link">
                Mock Interview
              </Link>
              <Link to="/career-twin" className="nav-link">
                Career Twin
              </Link>
              <Link to="/career-path" className="nav-link">
                Career Path
              </Link>
              <Link to="/jobs" className="nav-link">
                Jobs
              </Link>
              <Link to="/my-applications" className="nav-link">
                My Applications
              </Link>
              {user?.role === 'recruiter' && (
                <Link to="/recruiter" className="nav-link">
                  Recruiter
                </Link>
              )}
              <Link to="/analytics" className="nav-link">
                Analytics
              </Link>
            </div>

            <div className="navbar-actions">
              <div className="user-info">
                <span className="user-name">{user?.full_name}</span>
                <span className="user-role badge badge-primary">
                  {user?.role}
                </span>
              </div>
              <button onClick={handleLogout} className="btn btn-sm btn-outline">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
