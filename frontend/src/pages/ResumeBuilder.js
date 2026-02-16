import React, { useState } from 'react';
import { resumeAPI } from '../services/api';
import {
    User, Mail, Phone, MapPin, Linkedin, Briefcase, GraduationCap,
    FolderKanban, Award, Plus, X, Loader2, CheckCircle, FileText
} from 'lucide-react';
import '../styles/ResumeBuilder.css';

function ResumeBuilder() {
    const [formData, setFormData] = useState({
        personal_info: { name: '', email: '', phone: '', location: '', linkedin: '' },
        professional_summary: '',
        skills: [],
        areas_of_interest: [],
        education: [],
        experience: [],
        projects: [],
        certifications: [],
    });

    const [skillInput, setSkillInput] = useState('');
    const [interestInput, setInterestInput] = useState('');
    const [template, setTemplate] = useState('modern');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [activeSection, setActiveSection] = useState('personal');

    const templates = [
        { id: 'modern', name: 'Modern', color: '#6366f1' },
        { id: 'classic', name: 'Classic', color: '#1f2937' },
        { id: 'professional', name: 'Professional', color: '#0891b2' },
        { id: 'creative', name: 'Creative', color: '#db2777' },
    ];

    const sections = [
        { id: 'personal', label: 'Personal Info', icon: User },
        { id: 'summary', label: 'Summary', icon: FileText },
        { id: 'skills', label: 'Skills', icon: Award },
        { id: 'education', label: 'Education', icon: GraduationCap },
        { id: 'experience', label: 'Experience', icon: Briefcase },
        { id: 'projects', label: 'Projects', icon: FolderKanban },
    ];

    const handlePersonalInfoChange = (e) => {
        setFormData({
            ...formData,
            personal_info: { ...formData.personal_info, [e.target.name]: e.target.value },
        });
    };

    const addSkill = () => {
        if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
            setFormData({ ...formData, skills: [...formData.skills, skillInput.trim()] });
            setSkillInput('');
        }
    };

    const removeSkill = (index) => {
        setFormData({ ...formData, skills: formData.skills.filter((_, i) => i !== index) });
    };

    const addInterest = () => {
        if (interestInput.trim() && !formData.areas_of_interest.includes(interestInput.trim())) {
            setFormData({ ...formData, areas_of_interest: [...formData.areas_of_interest, interestInput.trim()] });
            setInterestInput('');
        }
    };

    const removeInterest = (index) => {
        setFormData({ ...formData, areas_of_interest: formData.areas_of_interest.filter((_, i) => i !== index) });
    };

    const addEducation = () => {
        setFormData({
            ...formData,
            education: [...formData.education, { institution: '', degree: '', field: '', start_date: '', end_date: '', gpa: '' }],
        });
    };

    const updateEducation = (index, field, value) => {
        const updated = [...formData.education];
        updated[index] = { ...updated[index], [field]: value };
        setFormData({ ...formData, education: updated });
    };

    const removeEducation = (index) => {
        setFormData({ ...formData, education: formData.education.filter((_, i) => i !== index) });
    };

    const addExperience = () => {
        setFormData({
            ...formData,
            experience: [...formData.experience, { company: '', position: '', start_date: '', end_date: '', description: '', current: false }],
        });
    };

    const updateExperience = (index, field, value) => {
        const updated = [...formData.experience];
        updated[index] = { ...updated[index], [field]: value };
        setFormData({ ...formData, experience: updated });
    };

    const removeExperience = (index) => {
        setFormData({ ...formData, experience: formData.experience.filter((_, i) => i !== index) });
    };

    const addProject = () => {
        setFormData({
            ...formData,
            projects: [...formData.projects, { name: '', description: '', technologies: '', link: '' }],
        });
    };

    const updateProject = (index, field, value) => {
        const updated = [...formData.projects];
        updated[index] = { ...updated[index], [field]: value };
        setFormData({ ...formData, projects: updated });
    };

    const removeProject = (index) => {
        setFormData({ ...formData, projects: formData.projects.filter((_, i) => i !== index) });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess('');

        try {
            await resumeAPI.create({ resume_data: formData, template });
            setSuccess('Resume created successfully!');
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to create resume');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">Resume Builder</h1>
                    <p className="page-description">Create an ATS-optimized resume with our professional templates</p>
                </div>

                <div className="builder-layout">
                    {/* Sidebar */}
                    <div className="builder-sidebar">
                        <div className="sidebar-section">
                            <h3 className="sidebar-title">Sections</h3>
                            <nav className="section-nav">
                                {sections.map((section) => (
                                    <button
                                        key={section.id}
                                        className={`section-nav-item ${activeSection === section.id ? 'active' : ''}`}
                                        onClick={() => setActiveSection(section.id)}
                                    >
                                        <section.icon size={18} />
                                        <span>{section.label}</span>
                                    </button>
                                ))}
                            </nav>
                        </div>

                        <div className="sidebar-section">
                            <h3 className="sidebar-title">Template</h3>
                            <div className="template-grid">
                                {templates.map((t) => (
                                    <button
                                        key={t.id}
                                        className={`template-option ${template === t.id ? 'active' : ''}`}
                                        onClick={() => setTemplate(t.id)}
                                        style={{ '--template-color': t.color }}
                                    >
                                        <div className="template-preview"></div>
                                        <span>{t.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="builder-form">
                        {success && (
                            <div className="alert alert-success">
                                <CheckCircle size={18} />
                                <span>{success}</span>
                            </div>
                        )}

                        {error && (
                            <div className="alert alert-danger">
                                <X size={18} />
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Personal Info */}
                        {activeSection === 'personal' && (
                            <div className="form-section">
                                <h2 className="form-section-title">
                                    <User size={20} />
                                    Personal Information
                                </h2>
                                <div className="grid grid-2">
                                    <div className="form-group">
                                        <label className="form-label">Full Name *</label>
                                        <div className="input-with-icon">
                                            <User size={18} className="input-icon" />
                                            <input type="text" name="name" className="form-control" placeholder="John Doe"
                                                value={formData.personal_info.name} onChange={handlePersonalInfoChange} required />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Email *</label>
                                        <div className="input-with-icon">
                                            <Mail size={18} className="input-icon" />
                                            <input type="email" name="email" className="form-control" placeholder="john@example.com"
                                                value={formData.personal_info.email} onChange={handlePersonalInfoChange} required />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Phone</label>
                                        <div className="input-with-icon">
                                            <Phone size={18} className="input-icon" />
                                            <input type="tel" name="phone" className="form-control" placeholder="+1 234 567 890"
                                                value={formData.personal_info.phone} onChange={handlePersonalInfoChange} />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Location</label>
                                        <div className="input-with-icon">
                                            <MapPin size={18} className="input-icon" />
                                            <input type="text" name="location" className="form-control" placeholder="New York, NY"
                                                value={formData.personal_info.location} onChange={handlePersonalInfoChange} />
                                        </div>
                                    </div>
                                    <div className="form-group full-width">
                                        <label className="form-label">LinkedIn</label>
                                        <div className="input-with-icon">
                                            <Linkedin size={18} className="input-icon" />
                                            <input type="url" name="linkedin" className="form-control" placeholder="linkedin.com/in/johndoe"
                                                value={formData.personal_info.linkedin} onChange={handlePersonalInfoChange} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Summary */}
                        {activeSection === 'summary' && (
                            <div className="form-section">
                                <h2 className="form-section-title">
                                    <FileText size={20} />
                                    Professional Summary
                                </h2>
                                <div className="form-group">
                                    <textarea className="form-control" rows="5" placeholder="Write a compelling professional summary highlighting your key achievements and career goals..."
                                        value={formData.professional_summary}
                                        onChange={(e) => setFormData({ ...formData, professional_summary: e.target.value })} />
                                    <p className="form-hint">2-4 sentences about your experience and what you bring to the role</p>
                                </div>
                            </div>
                        )}

                        {/* Skills */}
                        {activeSection === 'skills' && (
                            <div className="form-section">
                                <h2 className="form-section-title">
                                    <Award size={20} />
                                    Skills & Interests
                                </h2>

                                <div className="form-group">
                                    <label className="form-label">Skills</label>
                                    <div className="input-group">
                                        <input type="text" className="form-control" placeholder="Add a skill (e.g., JavaScript, React)"
                                            value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())} />
                                        <button type="button" onClick={addSkill} className="btn btn-primary">
                                            <Plus size={18} /> Add
                                        </button>
                                    </div>
                                    {formData.skills.length > 0 && (
                                        <div className="skills-list">
                                            {formData.skills.map((skill, index) => (
                                                <span key={index} className="skill-tag">
                                                    {skill}
                                                    <button type="button" onClick={() => removeSkill(index)} className="remove-btn"><X size={14} /></button>
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Areas of Interest</label>
                                    <div className="input-group">
                                        <input type="text" className="form-control" placeholder="Add an area of interest"
                                            value={interestInput} onChange={(e) => setInterestInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())} />
                                        <button type="button" onClick={addInterest} className="btn btn-secondary">
                                            <Plus size={18} /> Add
                                        </button>
                                    </div>
                                    {formData.areas_of_interest.length > 0 && (
                                        <div className="skills-list">
                                            {formData.areas_of_interest.map((interest, index) => (
                                                <span key={index} className="skill-tag interest">
                                                    {interest}
                                                    <button type="button" onClick={() => removeInterest(index)} className="remove-btn"><X size={14} /></button>
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Education */}
                        {activeSection === 'education' && (
                            <div className="form-section">
                                <h2 className="form-section-title">
                                    <GraduationCap size={20} />
                                    Education
                                </h2>

                                {formData.education.map((edu, index) => (
                                    <div key={index} className="entry-card">
                                        <button type="button" className="entry-remove" onClick={() => removeEducation(index)}><X size={18} /></button>
                                        <div className="grid grid-2">
                                            <div className="form-group">
                                                <label className="form-label">Institution</label>
                                                <input type="text" className="form-control" placeholder="University Name"
                                                    value={edu.institution} onChange={(e) => updateEducation(index, 'institution', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Degree</label>
                                                <input type="text" className="form-control" placeholder="Bachelor of Science"
                                                    value={edu.degree} onChange={(e) => updateEducation(index, 'degree', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Field of Study</label>
                                                <input type="text" className="form-control" placeholder="Computer Science"
                                                    value={edu.field} onChange={(e) => updateEducation(index, 'field', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">GPA (Optional)</label>
                                                <input type="text" className="form-control" placeholder="3.8/4.0"
                                                    value={edu.gpa} onChange={(e) => updateEducation(index, 'gpa', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Start Date</label>
                                                <input type="month" className="form-control"
                                                    value={edu.start_date} onChange={(e) => updateEducation(index, 'start_date', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">End Date</label>
                                                <input type="month" className="form-control"
                                                    value={edu.end_date} onChange={(e) => updateEducation(index, 'end_date', e.target.value)} />
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <button type="button" className="btn btn-secondary btn-block" onClick={addEducation}>
                                    <Plus size={18} /> Add Education
                                </button>
                            </div>
                        )}

                        {/* Experience */}
                        {activeSection === 'experience' && (
                            <div className="form-section">
                                <h2 className="form-section-title">
                                    <Briefcase size={20} />
                                    Work Experience
                                </h2>

                                {formData.experience.map((exp, index) => (
                                    <div key={index} className="entry-card">
                                        <button type="button" className="entry-remove" onClick={() => removeExperience(index)}><X size={18} /></button>
                                        <div className="grid grid-2">
                                            <div className="form-group">
                                                <label className="form-label">Company</label>
                                                <input type="text" className="form-control" placeholder="Company Name"
                                                    value={exp.company} onChange={(e) => updateExperience(index, 'company', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Position</label>
                                                <input type="text" className="form-control" placeholder="Software Engineer"
                                                    value={exp.position} onChange={(e) => updateExperience(index, 'position', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Start Date</label>
                                                <input type="month" className="form-control"
                                                    value={exp.start_date} onChange={(e) => updateExperience(index, 'start_date', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">End Date</label>
                                                <input type="month" className="form-control" disabled={exp.current}
                                                    value={exp.end_date} onChange={(e) => updateExperience(index, 'end_date', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="checkbox-label">
                                                <input type="checkbox" checked={exp.current}
                                                    onChange={(e) => updateExperience(index, 'current', e.target.checked)} />
                                                <span>I currently work here</span>
                                            </label>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Description</label>
                                            <textarea className="form-control" rows="3" placeholder="Describe your responsibilities and achievements..."
                                                value={exp.description} onChange={(e) => updateExperience(index, 'description', e.target.value)} />
                                        </div>
                                    </div>
                                ))}

                                <button type="button" className="btn btn-secondary btn-block" onClick={addExperience}>
                                    <Plus size={18} /> Add Experience
                                </button>
                            </div>
                        )}

                        {/* Projects */}
                        {activeSection === 'projects' && (
                            <div className="form-section">
                                <h2 className="form-section-title">
                                    <FolderKanban size={20} />
                                    Projects
                                </h2>

                                {formData.projects.map((project, index) => (
                                    <div key={index} className="entry-card">
                                        <button type="button" className="entry-remove" onClick={() => removeProject(index)}><X size={18} /></button>
                                        <div className="grid grid-2">
                                            <div className="form-group">
                                                <label className="form-label">Project Name</label>
                                                <input type="text" className="form-control" placeholder="Project Name"
                                                    value={project.name} onChange={(e) => updateProject(index, 'name', e.target.value)} />
                                            </div>
                                            <div className="form-group">
                                                <label className="form-label">Link (Optional)</label>
                                                <input type="url" className="form-control" placeholder="https://github.com/..."
                                                    value={project.link} onChange={(e) => updateProject(index, 'link', e.target.value)} />
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Technologies Used</label>
                                            <input type="text" className="form-control" placeholder="React, Node.js, MongoDB"
                                                value={project.technologies} onChange={(e) => updateProject(index, 'technologies', e.target.value)} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Description</label>
                                            <textarea className="form-control" rows="3" placeholder="Describe the project, your role, and key features..."
                                                value={project.description} onChange={(e) => updateProject(index, 'description', e.target.value)} />
                                        </div>
                                    </div>
                                ))}

                                <button type="button" className="btn btn-secondary btn-block" onClick={addProject}>
                                    <Plus size={18} /> Add Project
                                </button>
                            </div>
                        )}

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
                                {loading ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        <span>Creating...</span>
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle size={20} />
                                        <span>Create Resume</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ResumeBuilder;
