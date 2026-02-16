import React, { useState } from 'react';
import { careerTwinAPI } from '../services/api';
import {
    Users, Sparkles, Target, BookOpen, TrendingUp, Plus, X,
    Loader2, ChevronRight, Award, Briefcase, GraduationCap,
    CheckCircle, AlertCircle, Clock, Zap, Star
} from 'lucide-react';
import '../styles/CareerTwin.css';

// Dummy data for fallback when API fails
const DUMMY_RESULT = {
    career_twin: {
        profile_name: "Full Stack Developer",
        description: "A versatile developer skilled in both frontend and backend technologies, capable of building complete web applications from database to user interface. Full stack developers are highly valued for their ability to work across the entire technology stack.",
        similarity_score: 85,
        required_skills: ["JavaScript", "React", "Node.js", "Python", "MongoDB", "Docker", "AWS", "Git"],
        matched_skills: ["javascript", "react", "python"],
        missing_skills: ["docker", "aws", "mongodb"],
        experience_years: 4,
        education: "B.Tech in Computer Science",
        interests: ["Web Development", "Cloud Computing", "System Architecture"]
    },
    roadmap: [
        {
            phase: "Foundation",
            duration: "2-3 months",
            skills_to_learn: ["HTML", "CSS", "JavaScript Basics"],
            projects: ["Portfolio Website", "Todo App"]
        },
        {
            phase: "Frontend Development",
            duration: "3-4 months",
            skills_to_learn: ["React", "State Management", "API Integration"],
            projects: ["E-commerce Frontend", "Dashboard"]
        },
        {
            phase: "Backend & DevOps",
            duration: "4-6 months",
            skills_to_learn: ["Node.js", "MongoDB", "Docker", "AWS"],
            projects: ["Full Stack Application", "Cloud Deployment"]
        }
    ],
    ai_roadmap: null,
    next_steps: [
        "Priority: Learn Docker, AWS, MongoDB",
        "Build projects: Full Stack Application, Cloud Deployment",
        "Target experience: 4+ years in relevant field",
        "Network with professionals in this role",
        "Contribute to open-source projects"
    ]
};

function CareerTwin() {
    const [step, setStep] = useState('input');
    const [formData, setFormData] = useState({ skills: [], interests: [], education: '' });
    const [skillInput, setSkillInput] = useState('');
    const [interestInput, setInterestInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [usedFallback, setUsedFallback] = useState(false);

    const commonSkills = [
        'Python', 'JavaScript', 'React', 'Node.js', 'Java', 'C++',
        'SQL', 'MongoDB', 'Docker', 'AWS', 'Git', 'Machine Learning',
        'Data Analysis', 'HTML', 'CSS', 'TypeScript', 'Angular', 'Vue.js'
    ];

    const commonInterests = [
        'Web Development', 'Mobile Development', 'Data Science',
        'Machine Learning', 'Cloud Computing', 'DevOps',
        'UI/UX Design', 'Backend Development', 'Frontend Development'
    ];

    const toggleSkill = (skill) => {
        if (formData.skills.includes(skill)) {
            setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
        } else {
            setFormData({ ...formData, skills: [...formData.skills, skill] });
        }
    };

    const addCustomSkill = () => {
        if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
            setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
            setSkillInput('');
        }
    };

    const removeSkill = (skill) => {
        setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
    };

    const toggleInterest = (interest) => {
        if (formData.interests.includes(interest)) {
            setFormData({ ...formData, interests: formData.interests.filter((i) => i !== interest) });
        } else {
            setFormData({ ...formData, interests: [...formData.interests, interest] });
        }
    };

    const addCustomInterest = () => {
        if (interestInput.trim() && !formData.interests.includes(interestInput.trim())) {
            setFormData({ ...formData, interests: [...formData.interests, interestInput.trim()] });
            setInterestInput('');
        }
    };

    const removeInterest = (interest) => {
        setFormData({ ...formData, interests: formData.interests.filter((i) => i !== interest) });
    };

    const findCareerTwin = async () => {
        if (formData.skills.length === 0 && formData.interests.length === 0) {
            setError('Please add at least some skills or interests');
            return;
        }

        setLoading(true);
        setError('');
        setUsedFallback(false);

        try {
            const response = await careerTwinAPI.find(formData);
            setResult(response.data);
            setStep('results');
        } catch (err) {
            // Use dummy data as fallback
            console.log('API failed, using dummy data');
            setResult(DUMMY_RESULT);
            setUsedFallback(true);
            setStep('results');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setStep('input');
        setResult(null);
        setError('');
        setUsedFallback(false);
    };

    // Helper function to get career growth text
    const getCareerGrowth = (experienceYears) => {
        if (experienceYears >= 8) return "Senior Leadership Path";
        if (experienceYears >= 5) return "Senior Level Position";
        if (experienceYears >= 3) return "Mid-Senior Level";
        return "Early Career Growth";
    };

    // Helper to render roadmap phases
    const renderRoadmap = () => {
        if (!result) return null;

        // Check for AI roadmap first
        if (result.ai_roadmap && typeof result.ai_roadmap === 'object') {
            return (
                <div className="ai-roadmap">
                    {result.ai_roadmap.overview && (
                        <p className="roadmap-overview">{result.ai_roadmap.overview}</p>
                    )}
                    {result.ai_roadmap.estimated_duration && (
                        <div className="roadmap-duration">
                            <Clock size={16} />
                            <span>Estimated Duration: {result.ai_roadmap.estimated_duration}</span>
                        </div>
                    )}
                    {result.ai_roadmap.phases && result.ai_roadmap.phases.map((phase, index) => (
                        <div key={index} className="roadmap-phase">
                            <div className="phase-header">
                                <span className="phase-number">{index + 1}</span>
                                <div className="phase-info">
                                    <h4>{phase.phase_name || phase.phase}</h4>
                                    <span className="phase-duration">{phase.duration}</span>
                                </div>
                            </div>
                            {phase.skills_to_learn && (
                                <div className="phase-skills">
                                    <span className="phase-label">Skills:</span>
                                    {phase.skills_to_learn.map((skill, i) => (
                                        <span key={i} className="phase-skill-tag">{skill}</span>
                                    ))}
                                </div>
                            )}
                            {phase.projects && (
                                <div className="phase-projects">
                                    <span className="phase-label">Projects:</span>
                                    {phase.projects.map((project, i) => (
                                        <span key={i} className="phase-project">{project}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    {result.ai_roadmap.tips && (
                        <div className="roadmap-tips">
                            <h4><Zap size={16} /> Pro Tips</h4>
                            <ul>
                                {result.ai_roadmap.tips.map((tip, i) => (
                                    <li key={i}>{tip}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            );
        }

        // Fall back to regular roadmap
        if (result.roadmap && Array.isArray(result.roadmap) && result.roadmap.length > 0) {
            return (
                <div className="structured-roadmap">
                    {result.roadmap.map((phase, index) => (
                        <div key={index} className="roadmap-phase">
                            <div className="phase-header">
                                <span className="phase-number">{index + 1}</span>
                                <div className="phase-info">
                                    <h4>{phase.phase}</h4>
                                    <span className="phase-duration">{phase.duration}</span>
                                </div>
                            </div>
                            {phase.skills_to_learn && (
                                <div className="phase-skills">
                                    <span className="phase-label">Skills:</span>
                                    {phase.skills_to_learn.map((skill, i) => (
                                        <span key={i} className="phase-skill-tag">{skill}</span>
                                    ))}
                                </div>
                            )}
                            {phase.projects && (
                                <div className="phase-projects">
                                    <span className="phase-label">Projects:</span>
                                    {phase.projects.map((project, i) => (
                                        <span key={i} className="phase-project">{project}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            );
        }

        return <p className="no-roadmap">Complete the skill gaps to unlock your personalized roadmap!</p>;
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">Career Twin Finder</h1>
                    <p className="page-description">
                        Discover your ideal career path based on your skills and interests
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        <AlertCircle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                {step === 'input' && (
                    <div className="twin-input-layout">
                        <div className="input-section">
                            {/* Skills Card */}
                            <div className="card">
                                <h2 className="card-title">
                                    <Award size={20} />
                                    Your Skills
                                </h2>
                                <p className="card-subtitle">Select skills you have or add custom ones</p>

                                <div className="quick-select">
                                    {commonSkills.map((skill) => (
                                        <button
                                            key={skill}
                                            onClick={() => toggleSkill(skill)}
                                            className={`quick-btn ${formData.skills.includes(skill) ? 'selected' : ''}`}
                                        >
                                            {formData.skills.includes(skill) && <CheckCircle size={14} />}
                                            {skill}
                                        </button>
                                    ))}
                                </div>

                                <div className="input-group">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Add a custom skill..."
                                        value={skillInput}
                                        onChange={(e) => setSkillInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())}
                                    />
                                    <button type="button" onClick={addCustomSkill} className="btn btn-secondary">
                                        <Plus size={18} />
                                    </button>
                                </div>

                                {formData.skills.length > 0 && (
                                    <div className="selected-items">
                                        <span className="selected-label">Selected ({formData.skills.length}):</span>
                                        <div className="skills-list">
                                            {formData.skills.map((skill) => (
                                                <span key={skill} className="skill-tag">
                                                    {skill}
                                                    <button type="button" onClick={() => removeSkill(skill)} className="remove-btn">
                                                        <X size={14} />
                                                    </button>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Interests Card */}
                            <div className="card">
                                <h2 className="card-title">
                                    <Target size={20} />
                                    Your Interests
                                </h2>
                                <p className="card-subtitle">What areas are you passionate about?</p>

                                <div className="quick-select">
                                    {commonInterests.map((interest) => (
                                        <button
                                            key={interest}
                                            onClick={() => toggleInterest(interest)}
                                            className={`quick-btn interest ${formData.interests.includes(interest) ? 'selected' : ''}`}
                                        >
                                            {formData.interests.includes(interest) && <CheckCircle size={14} />}
                                            {interest}
                                        </button>
                                    ))}
                                </div>

                                <div className="input-group">
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Add a custom interest..."
                                        value={interestInput}
                                        onChange={(e) => setInterestInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomInterest())}
                                    />
                                    <button type="button" onClick={addCustomInterest} className="btn btn-secondary">
                                        <Plus size={18} />
                                    </button>
                                </div>

                                {formData.interests.length > 0 && (
                                    <div className="selected-items">
                                        <span className="selected-label">Selected ({formData.interests.length}):</span>
                                        <div className="skills-list">
                                            {formData.interests.map((interest) => (
                                                <span key={interest} className="skill-tag interest">
                                                    {interest}
                                                    <button type="button" onClick={() => removeInterest(interest)} className="remove-btn">
                                                        <X size={14} />
                                                    </button>
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Education Card */}
                            <div className="card">
                                <h2 className="card-title">
                                    <GraduationCap size={20} />
                                    Education (Optional)
                                </h2>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., B.Tech in Computer Science"
                                    value={formData.education}
                                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                                />
                            </div>

                            <button onClick={findCareerTwin} className="btn btn-primary btn-lg btn-block" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        <span>Finding Your Match...</span>
                                    </>
                                ) : (
                                    <>
                                        <Users size={20} />
                                        <span>Find My Career Twin</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                )}

                {step === 'results' && result && (
                    <div className="twin-results">
                        {usedFallback && (
                            <div className="alert alert-warning">
                                <AlertCircle size={18} />
                                <span>Showing sample results. AI features will be available soon!</span>
                            </div>
                        )}

                        {/* Twin Profile */}
                        <div className="twin-profile card">
                            <div className="twin-header">
                                <div className="twin-avatar">
                                    <Users size={32} />
                                </div>
                                <div className="twin-info">
                                    <h2 className="twin-name">{result.career_twin.profile_name}</h2>
                                    <p className="twin-match">
                                        <Sparkles size={16} />
                                        <span className="match-score">{result.career_twin.similarity_score}% Match</span>
                                    </p>
                                </div>
                            </div>

                            <p className="twin-description">{result.career_twin.description}</p>

                            <div className="twin-details">
                                <div className="detail-item">
                                    <Briefcase size={18} />
                                    <span>{result.career_twin.experience_years}+ years experience</span>
                                </div>
                                <div className="detail-item">
                                    <TrendingUp size={18} />
                                    <span>{getCareerGrowth(result.career_twin.experience_years)}</span>
                                </div>
                                <div className="detail-item">
                                    <GraduationCap size={18} />
                                    <span>{result.career_twin.education}</span>
                                </div>
                            </div>

                            {result.career_twin.required_skills && (
                                <div className="twin-skills">
                                    <h3>Core Skills Required</h3>
                                    <div className="skills-list">
                                        {result.career_twin.required_skills.map((skill, index) => (
                                            <span key={index} className="skill-tag">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {result.career_twin.matched_skills && result.career_twin.matched_skills.length > 0 && (
                                <div className="twin-skills matched">
                                    <h3><CheckCircle size={16} /> Skills You Have</h3>
                                    <div className="skills-list">
                                        {result.career_twin.matched_skills.map((skill, index) => (
                                            <span key={index} className="skill-tag success">{skill}</span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Missing Skills / Skills Gap */}
                        {result.career_twin.missing_skills && result.career_twin.missing_skills.length > 0 && (
                            <div className="card skills-gap-card">
                                <h2 className="card-title">
                                    <Target size={20} />
                                    Skills Gap Analysis
                                </h2>
                                <p className="card-subtitle">Skills to develop for this career path</p>
                                <div className="skills-list">
                                    {result.career_twin.missing_skills.map((skill, index) => (
                                        <span key={index} className="skill-tag warning">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Learning Roadmap */}
                        <div className="roadmap-card card">
                            <h2 className="card-title">
                                <BookOpen size={20} />
                                Personalized Learning Roadmap
                            </h2>
                            <div className="roadmap-content">
                                {renderRoadmap()}
                            </div>
                        </div>

                        {/* Next Steps */}
                        {result.next_steps && result.next_steps.length > 0 && (
                            <div className="card next-steps-card">
                                <h2 className="card-title">
                                    <Star size={20} />
                                    Next Steps
                                </h2>
                                <ul className="next-steps-list">
                                    {result.next_steps.map((step, index) => (
                                        <li key={index}>
                                            <ChevronRight size={16} />
                                            <span>{step}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="results-actions">
                            <button onClick={resetForm} className="btn btn-secondary btn-lg">
                                <ChevronRight size={20} style={{ transform: 'rotate(180deg)' }} />
                                <span>Start Over</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CareerTwin;
