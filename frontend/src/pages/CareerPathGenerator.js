import React, { useState } from 'react';
import { careerPathAPI } from '../services/api';
import './CareerPathGenerator.css';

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
    'Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'DevOps Engineer',
    'Mobile Developer',
    'Machine Learning Engineer',
    'Cloud Engineer',
    'Data Engineer',
    'UI/UX Designer',
    'Product Manager',
  ];

  const addSkill = () => {
    if (skillInput.trim() && !formData.current_skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        current_skills: [...formData.current_skills, skillInput.trim()],
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setFormData({
      ...formData,
      current_skills: formData.current_skills.filter((s) => s !== skill),
    });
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
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Career Path Generator</h1>
        <p className="page-description">
          Get a personalized roadmap to your dream career
        </p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="career-path-container">
        <div className="input-section card">
          <h2 className="section-title">Your Details</h2>

          <div className="form-group">
            <label className="form-label">Target Role *</label>
            <select
              className="form-control"
              value={formData.target_role}
              onChange={(e) =>
                setFormData({ ...formData, target_role: e.target.value })
              }
            >
              <option value="">Select a role...</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Current Skills (Optional)</label>
            <div className="input-with-button">
              <input
                type="text"
                className="form-control"
                placeholder="Add a skill..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyPress={(e) =>
                  e.key === 'Enter' && (e.preventDefault(), addSkill())
                }
              />
              <button type="button" onClick={addSkill} className="btn btn-secondary">
                Add
              </button>
            </div>
            <div className="skills-list mt-2">
              {formData.current_skills.map((skill) => (
                <span key={skill} className="badge badge-primary">
                  {skill}
                  <button
                    type="button"
                    onClick={() => removeSkill(skill)}
                    className="badge-remove"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Experience Level</label>
            <div className="experience-selector">
              {['Entry', 'Mid', 'Senior'].map((level) => (
                <label key={level} className="experience-option">
                  <input
                    type="radio"
                    name="experience"
                    value={level}
                    checked={formData.experience_level === level}
                    onChange={(e) =>
                      setFormData({ ...formData, experience_level: e.target.value })
                    }
                  />
                  <span className="experience-badge">{level}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            onClick={generatePath}
            className="btn btn-primary btn-lg"
            disabled={loading}
          >
            {loading ? 'Generating...' : 'Generate Career Path'}
          </button>
        </div>

        {careerPath && (
          <div className="career-path-result">
            <div className="card">
              <h2 className="section-title">Your Career Path</h2>
              <p className="path-overview">{careerPath.overview}</p>

              <div className="path-stats">
                <div className="stat-box">
                  <div className="stat-label">Time to Proficiency</div>
                  <div className="stat-value">{careerPath.time_to_proficiency}</div>
                </div>
                {careerPath.salary_range && (
                  <>
                    <div className="stat-box">
                      <div className="stat-label">Entry Salary</div>
                      <div className="stat-value">{careerPath.salary_range.entry}</div>
                    </div>
                    <div className="stat-box">
                      <div className="stat-label">Senior Salary</div>
                      <div className="stat-value">
                        {careerPath.salary_range.senior}
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {careerPath.learning_path && (
              <div className="card">
                <h2 className="section-title">Learning Path</h2>
                <div className="learning-timeline">
                  {careerPath.learning_path.map((phase, index) => (
                    <div key={index} className="timeline-phase">
                      <div className="phase-number">{index + 1}</div>
                      <div className="phase-content">
                        <h3>{phase.phase}</h3>
                        <p className="phase-duration">Duration: {phase.duration}</p>

                        <div className="phase-details">
                          <div className="detail-section">
                            <strong>Skills to Learn:</strong>
                            <div className="skills-list">
                              {phase.skills.map((skill, i) => (
                                <span key={i} className="badge badge-primary">
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>

                          {phase.projects && (
                            <div className="detail-section">
                              <strong>Projects:</strong>
                              <ul>
                                {phase.projects.map((project, i) => (
                                  <li key={i}>{project}</li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {phase.resources && (
                            <div className="detail-section">
                              <strong>Resources:</strong>
                              <ul>
                                {phase.resources.map((resource, i) => (
                                  <li key={i}>{resource}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {careerPath.portfolio_projects && (
              <div className="card">
                <h2 className="section-title">Portfolio Projects</h2>
                <div className="portfolio-projects">
                  {careerPath.portfolio_projects.map((project, index) => (
                    <div key={index} className="project-card">
                      <h3>{project.name}</h3>
                      <p>{project.description}</p>
                      {project.skills_demonstrated && (
                        <div className="skills-list">
                          {project.skills_demonstrated.map((skill, i) => (
                            <span key={i} className="badge badge-success">
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                      <p className="project-impact">
                        <strong>Impact:</strong> {project.impact}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {careerPath.job_titles_progression && (
              <div className="card">
                <h2 className="section-title">Career Progression</h2>
                <div className="progression-path">
                  {careerPath.job_titles_progression.map((title, index) => (
                    <div key={index} className="progression-step">
                      <div className="step-number">{index + 1}</div>
                      <div className="step-title">{title}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default CareerPathGenerator;
