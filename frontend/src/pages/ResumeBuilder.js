import React, { useState } from 'react';
import { resumeAPI } from '../services/api';
import './ResumeBuilder.css';

function ResumeBuilder() {
  const [formData, setFormData] = useState({
    personal_info: {
      name: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
    },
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

  const handlePersonalInfoChange = (e) => {
    setFormData({
      ...formData,
      personal_info: {
        ...formData.personal_info,
        [e.target.name]: e.target.value,
      },
    });
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()],
      });
      setSkillInput('');
    }
  };

  const removeSkill = (index) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((_, i) => i !== index),
    });
  };

  const addInterest = () => {
    if (interestInput.trim()) {
      setFormData({
        ...formData,
        areas_of_interest: [...formData.areas_of_interest, interestInput.trim()],
      });
      setInterestInput('');
    }
  };

  const removeInterest = (index) => {
    setFormData({
      ...formData,
      areas_of_interest: formData.areas_of_interest.filter((_, i) => i !== index),
    });
  };

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [
        ...formData.education,
        {
          institution: '',
          degree: '',
          field: '',
          start_date: '',
          end_date: '',
          gpa: '',
        },
      ],
    });
  };

  const updateEducation = (index, field, value) => {
    const updated = [...formData.education];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, education: updated });
  };

  const removeEducation = (index) => {
    setFormData({
      ...formData,
      education: formData.education.filter((_, i) => i !== index),
    });
  };

  const addExperience = () => {
    setFormData({
      ...formData,
      experience: [
        ...formData.experience,
        {
          company: '',
          position: '',
          start_date: '',
          end_date: '',
          description: [],
          current: false,
        },
      ],
    });
  };

  const updateExperience = (index, field, value) => {
    const updated = [...formData.experience];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, experience: updated });
  };

  const removeExperience = (index) => {
    setFormData({
      ...formData,
      experience: formData.experience.filter((_, i) => i !== index),
    });
  };

  const addProject = () => {
    setFormData({
      ...formData,
      projects: [
        ...formData.projects,
        {
          name: '',
          description: '',
          technologies: [],
          link: '',
        },
      ],
    });
  };

  const updateProject = (index, field, value) => {
    const updated = [...formData.projects];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, projects: updated });
  };

  const removeProject = (index) => {
    setFormData({
      ...formData,
      projects: formData.projects.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await resumeAPI.create({
        resume_data: formData,
        template: template,
      });
      setSuccess('Resume created successfully!');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create resume');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Resume Builder</h1>
        <p className="page-description">
          Create an ATS-friendly resume with professional templates
        </p>
      </div>

      <form onSubmit={handleSubmit} className="resume-form">
        <div className="card">
          <h2 className="section-title">Template Selection</h2>
          <div className="template-selector">
            {['modern', 'classic', 'professional', 'creative'].map((temp) => (
              <label key={temp} className="template-option">
                <input
                  type="radio"
                  name="template"
                  value={temp}
                  checked={template === temp}
                  onChange={(e) => setTemplate(e.target.value)}
                />
                <div className="template-preview">
                  <div className="template-name">{temp}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Personal Information</h2>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.personal_info.name}
                onChange={handlePersonalInfoChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.personal_info.email}
                onChange={handlePersonalInfoChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                name="phone"
                className="form-control"
                value={formData.personal_info.phone}
                onChange={handlePersonalInfoChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                type="text"
                name="location"
                className="form-control"
                value={formData.personal_info.location}
                onChange={handlePersonalInfoChange}
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Professional Summary</h2>
          <div className="form-group">
            <textarea
              className="form-control"
              rows="4"
              placeholder="Write a brief professional summary..."
              value={formData.professional_summary}
              onChange={(e) =>
                setFormData({ ...formData, professional_summary: e.target.value })
              }
            />
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Skills</h2>
          <div className="form-group">
            <div className="input-with-button">
              <input
                type="text"
                className="form-control"
                placeholder="Add a skill..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
              />
              <button type="button" onClick={addSkill} className="btn btn-secondary">
                Add
              </button>
            </div>
          </div>
          <div className="skills-list">
            {formData.skills.map((skill, index) => (
              <span key={index} className="badge badge-primary">
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(index)}
                  className="badge-remove"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Areas of Interest</h2>
          <div className="form-group">
            <div className="input-with-button">
              <input
                type="text"
                className="form-control"
                placeholder="Add an area of interest..."
                value={interestInput}
                onChange={(e) => setInterestInput(e.target.value)}
                onKeyPress={(e) =>
                  e.key === 'Enter' && (e.preventDefault(), addInterest())
                }
              />
              <button type="button" onClick={addInterest} className="btn btn-secondary">
                Add
              </button>
            </div>
          </div>
          <div className="skills-list">
            {formData.areas_of_interest.map((interest, index) => (
              <span key={index} className="badge badge-success">
                {interest}
                <button
                  type="button"
                  onClick={() => removeInterest(index)}
                  className="badge-remove"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Education</h2>
          {formData.education.map((edu, index) => (
            <div key={index} className="form-section">
              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Institution</label>
                  <input
                    type="text"
                    className="form-control"
                    value={edu.institution}
                    onChange={(e) =>
                      updateEducation(index, 'institution', e.target.value)
                    }
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Degree</label>
                  <input
                    type="text"
                    className="form-control"
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Field</label>
                  <input
                    type="text"
                    className="form-control"
                    value={edu.field}
                    onChange={(e) => updateEducation(index, 'field', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">GPA</label>
                  <input
                    type="text"
                    className="form-control"
                    value={edu.gpa}
                    onChange={(e) => updateEducation(index, 'gpa', e.target.value)}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeEducation(index)}
                className="btn btn-danger btn-sm"
              >
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={addEducation} className="btn btn-secondary">
            Add Education
          </button>
        </div>

        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <button type="submit" className="btn btn-primary btn-lg" disabled={loading}>
          {loading ? 'Creating Resume...' : 'Create Resume'}
        </button>
      </form>
    </div>
  );
}

export default ResumeBuilder;
