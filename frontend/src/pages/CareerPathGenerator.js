import React, { useState } from 'react';
import { careerPathAPI } from '../services/api';
import {
    Map, Target, Briefcase, GraduationCap, Clock, DollarSign,
    Plus, X, Loader2, BookOpen, CheckCircle, ArrowRight
} from 'lucide-react';
import '../styles/CareerPath.css';

function CareerPathGenerator() {
    const [formData, setFormData] = useState({
        target_role: '',
        current_skills: [],
        experience_level: 'Entry',
    });
    const [skillInput, setSkillInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [careerPath, setCareerPath] = useState(null);
    const [error, setError] = useState('');

    const roles = [
        'Software Engineer', 'Frontend Developer', 'Backend Developer',
        'Full Stack Developer', 'Data Scientist', 'DevOps Engineer',
        'Mobile Developer', 'Machine Learning Engineer', 'Cloud Engineer',
        'Data Engineer', 'UI/UX Designer', 'Product Manager',
    ];

    const experienceLevels = [
        { id: 'Entry', label: 'Entry Level', desc: '0-2 years' },
        { id: 'Mid', label: 'Mid Level', desc: '3-5 years' },
        { id: 'Senior', label: 'Senior Level', desc: '6+ years' },
    ];

    const addSkill = () => {
        if (skillInput.trim() && !formData.current_skills.includes(skillInput.trim())) {
            setFormData({ ...formData, current_skills: [...formData.current_skills, skillInput.trim()] });
            setSkillInput('');
        }
    };

    const removeSkill = (skill) => {
        setFormData({ ...formData, current_skills: formData.current_skills.filter((s) => s !== skill) });
    };

    const generatePath = async () => {
        if (!formData.target_role) {
            setError('Please select a target role');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await careerPathAPI.generate(formData);
            setCareerPath(response.data);
        } catch (err) {
            setError('Failed to generate career path. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">Career Path Generator</h1>
                    <p className="page-description">
                        Get a personalized roadmap to your dream career powered by AI
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        <span>{error}</span>
                    </div>
                )}

                <div className="path-layout">
                    {/* Input Section */}
                    <div className="path-input">
                        <div className="card">
                            <h2 className="card-title">
                                <Target size={20} />
                                Your Career Goals
                            </h2>

                            <div className="form-group">
                                <label className="form-label">Target Role *</label>
                                <select
                                    className="form-control"
                                    value={formData.target_role}
                                    onChange={(e) => setFormData({ ...formData, target_role: e.target.value })}
                                >
                                    <option value="">Select your dream role...</option>
                                    {roles.map((role) => (
                                        <option key={role} value={role}>{role}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">Current Skills (Optional)</label>
                                <div className="input-group">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Add your current skills..."
                                        value={skillInput}
                                        onChange={(e) => setSkillInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                                    />
                                    <button type="button" onClick={addSkill} className="btn btn-secondary">
                                        <Plus size={18} />
                                    </button>
                                </div>
                                {formData.current_skills.length > 0 && (
                                    <div className="skills-list">
                                        {formData.current_skills.map((skill) => (
                                            <span key={skill} className="skill-tag">
                                                {skill}
                                                <button type="button" onClick={() => removeSkill(skill)} className="remove-btn">
                                                    <X size={14} />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="form-group">
                                <label className="form-label">Experience Level</label>
                                <div className="experience-options">
                                    {experienceLevels.map((level) => (
                                        <label
                                            key={level.id}
                                            className={`experience-option ${formData.experience_level === level.id ? 'active' : ''}`}
                                        >
                                            <input
                                                type="radio"
                                                name="experience"
                                                value={level.id}
                                                checked={formData.experience_level === level.id}
                                                onChange={(e) => setFormData({ ...formData, experience_level: e.target.value })}
                                            />
                                            <span className="exp-label">{level.label}</span>
                                            <span className="exp-desc">{level.desc}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <button onClick={generatePath} className="btn btn-primary btn-lg btn-block" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        <span>Generating Path...</span>
                                    </>
                                ) : (
                                    <>
                                        <Map size={20} />
                                        <span>Generate Career Path</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Results Section */}
                    {careerPath && (
                        <div className="path-results">
                            {/* Overview */}
                            <div className="path-overview card">
                                <h2 className="card-title">Your Career Path</h2>
                                <p className="overview-text">{careerPath.overview}</p>

                                <div className="overview-stats">
                                    <div className="overview-stat">
                                        <Clock size={24} />
                                        <span className="stat-value">{careerPath.time_to_proficiency}</span>
                                        <span className="stat-label">Time to Proficiency</span>
                                    </div>
                                    {careerPath.salary_range && (
                                        <>
                                            <div className="overview-stat">
                                                <DollarSign size={24} />
                                                <span className="stat-value">{careerPath.salary_range.entry}</span>
                                                <span className="stat-label">Entry Salary</span>
                                            </div>
                                            <div className="overview-stat">
                                                <Briefcase size={24} />
                                                <span className="stat-value">{careerPath.salary_range.senior}</span>
                                                <span className="stat-label">Senior Salary</span>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Learning Path */}
                            {careerPath.learning_path && (
                                <div className="card">
                                    <h2 className="card-title">
                                        <BookOpen size={20} />
                                        Learning Roadmap
                                    </h2>

                                    <div className="learning-timeline">
                                        {careerPath.learning_path.map((phase, index) => (
                                            <div key={index} className="timeline-phase">
                                                <div className="phase-marker">
                                                    <div className="phase-number">{index + 1}</div>
                                                    {index < careerPath.learning_path.length - 1 && <div className="phase-line"></div>}
                                                </div>
                                                <div className="phase-content">
                                                    <div className="phase-header">
                                                        <h3>{phase.phase}</h3>
                                                        <span className="phase-duration">{phase.duration}</span>
                                                    </div>

                                                    {phase.skills && (
                                                        <div className="phase-skills">
                                                            {phase.skills.map((skill, i) => (
                                                                <span key={i} className="skill-tag">{skill}</span>
                                                            ))}
                                                        </div>
                                                    )}

                                                    {phase.resources && (
                                                        <div className="phase-resources">
                                                            <h4>Resources</h4>
                                                            <ul>
                                                                {phase.resources.map((resource, i) => (
                                                                    <li key={i}>
                                                                        <CheckCircle size={14} />
                                                                        <span>{resource}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}

                                                    {phase.projects && (
                                                        <div className="phase-projects">
                                                            <h4>Practice Projects</h4>
                                                            <ul>
                                                                {phase.projects.map((project, i) => (
                                                                    <li key={i}>
                                                                        <ArrowRight size={14} />
                                                                        <span>{project}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Milestones */}
                            {careerPath.milestones && (
                                <div className="card">
                                    <h2 className="card-title">
                                        <Target size={20} />
                                        Career Milestones
                                    </h2>
                                    <div className="milestones">
                                        {careerPath.milestones.map((milestone, index) => (
                                            <div key={index} className="milestone-item">
                                                <div className="milestone-icon">
                                                    <GraduationCap size={20} />
                                                </div>
                                                <div className="milestone-content">
                                                    <h4>{milestone.title}</h4>
                                                    <p>{milestone.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default CareerPathGenerator;
