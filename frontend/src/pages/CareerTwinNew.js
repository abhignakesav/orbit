import React, { useState } from 'react';
import { careerTwinAPI } from '../services/api';
import './CareerTwin.css';
import './CareerTwinEnhanced.css';

function CareerTwin() {
  const [step, setStep] = useState('input'); // input, results
  const [formData, setFormData] = useState({
    skills: [],
    interests: [],
    education: '',
  });
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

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

  const addSkill = (skill) => {
    if (!formData.skills.includes(skill)) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skill],
      });
    }
  };

  const addCustomSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()],
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skill) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter((s) => s !== skill),
    });
  };

  const addInterest = (interest) => {
    if (!formData.interests.includes(interest)) {
      setFormData({
        ...formData,
        interests: [...formData.interests, interest],
      });
    }
  };

  const addCustomInterest = () => {
    if (interestInput.trim() && !formData.interests.includes(interestInput.trim())) {
      setFormData({
        ...formData,
        interests: [...formData.interests, interestInput.trim()],
      });
      setInterestInput('');
    }
  };

  const removeInterest = (interest) => {
    setFormData({
      ...formData,
      interests: formData.interests.filter((i) => i !== interest),
    });
  };

  const findCareerTwin = async () => {
    if (formData.skills.length === 0 && formData.interests.length === 0) {
      setError('Please add at least some skills or interests');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await careerTwinAPI.find(formData);
      setResult(response.data);
      setStep('results');
    } catch (err) {
      setError('Failed to find career twin. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setStep('input');
    setResult(null);
    setError('');
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Career Twin Finder</h1>
        <p className="page-description">
          Find your career match based on your skills and interests
        </p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {step === 'input' && (
        <div className="career-twin-input">
          <div className="card">
            <h2 className="section-title">Your Skills</h2>
            <p className="section-description">
              Select from common skills or add your own
            </p>

            <div className="quick-select-skills">
              {commonSkills.map((skill) => (
                <button
                  key={skill}
                  onClick={() => addSkill(skill)}
                  className={`skill-button ${
                    formData.skills.includes(skill) ? 'selected' : ''
                  }`}
                  disabled={formData.skills.includes(skill)}
                >
                  {formData.skills.includes(skill) ? '✓ ' : ''}
                  {skill}
                </button>
              ))}
            </div>

            <div className="form-group mt-3">
              <label className="form-label">Add Custom Skill</label>
              <div className="input-with-button">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter a skill..."
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === 'Enter' && (e.preventDefault(), addCustomSkill())
                  }
                />
                <button
                  type="button"
                  onClick={addCustomSkill}
                  className="btn btn-secondary"
                >
                  Add
                </button>
              </div>
            </div>

            {formData.skills.length > 0 && (
              <div className="selected-items">
                <strong>Selected Skills:</strong>
                <div className="skills-list">
                  {formData.skills.map((skill) => (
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
            )}
          </div>

          <div className="card">
            <h2 className="section-title">Your Interests</h2>
            <p className="section-description">
              What areas are you interested in?
            </p>

            <div className="quick-select-skills">
              {commonInterests.map((interest) => (
                <button
                  key={interest}
                  onClick={() => addInterest(interest)}
                  className={`skill-button ${
                    formData.interests.includes(interest) ? 'selected' : ''
                  }`}
                  disabled={formData.interests.includes(interest)}
                >
                  {formData.interests.includes(interest) ? '✓ ' : ''}
                  {interest}
                </button>
              ))}
            </div>

            <div className="form-group mt-3">
              <label className="form-label">Add Custom Interest</label>
              <div className="input-with-button">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter an interest..."
                  value={interestInput}
                  onChange={(e) => setInterestInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === 'Enter' && (e.preventDefault(), addCustomInterest())
                  }
                />
                <button
                  type="button"
                  onClick={addCustomInterest}
                  className="btn btn-secondary"
                >
                  Add
                </button>
              </div>
            </div>

            {formData.interests.length > 0 && (
              <div className="selected-items">
                <strong>Selected Interests:</strong>
                <div className="skills-list">
                  {formData.interests.map((interest) => (
                    <span key={interest} className="badge badge-success">
                      {interest}
                      <button
                        type="button"
                        onClick={() => removeInterest(interest)}
                        className="badge-remove"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="card">
            <h2 className="section-title">Education (Optional)</h2>
            <input
              type="text"
              className="form-control"
              placeholder="e.g., B.Tech in Computer Science"
              value={formData.education}
              onChange={(e) =>
                setFormData({ ...formData, education: e.target.value })
              }
            />
          </div>

          <button
            onClick={findCareerTwin}
            className="btn btn-primary btn-lg"
            disabled={loading}
          >
            {loading ? 'Finding Match...' : 'Find My Career Twin'}
          </button>
        </div>
      )}

      {step === 'results' && result && (
        <div className="career-twin-results">
          <div className="card">
            <h2 className="section-title">Your Career Twin</h2>

            <div className="twin-profile">
              <div className="twin-header">
                <h3>{result.career_twin.profile_name}</h3>
                <div className="similarity-score">
                  <span className="score-label">Match Score:</span>
                  <span className="score-value">
                    {result.career_twin.similarity_score}%
                  </span>
                </div>
              </div>

              <p className="twin-description">{result.career_twin.description}</p>

              <div className="twin-details">
                <div className="detail-item">
                  <strong>Experience Required:</strong>
                  <span>{result.career_twin.experience_years}+ years</span>
                </div>
                <div className="detail-item">
                  <strong>Education:</strong>
                  <span>{result.career_twin.education}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="section-title">Skills Analysis</h2>

            <div className="skills-analysis">
              <div className="skills-section">
                <h3>Matched Skills ({result.career_twin.matched_skills.length})</h3>
                <div className="skills-list">
                  {result.career_twin.matched_skills.map((skill, index) => (
                    <span key={index} className="badge badge-success">
                      ✓ {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-section">
                <h3>Skills to Learn ({result.career_twin.missing_skills.length})</h3>
                <div className="skills-list">
                  {result.career_twin.missing_skills.map((skill, index) => (
                    <span key={index} className="badge badge-warning">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {result.ai_roadmap && (
            <div className="card">
              <h2 className="section-title">AI-Generated Learning Roadmap</h2>

              <div className="roadmap">
                <p className="roadmap-overview">{result.ai_roadmap.overview}</p>

                <div className="roadmap-phases">
                  {result.ai_roadmap.phases.map((phase, index) => (
                    <div key={index} className="phase-card">
                      <div className="phase-header">
                        <h3>{phase.phase_name}</h3>
                        <span className="phase-duration">{phase.duration}</span>
                      </div>

                      <div className="phase-content">
                        <div className="phase-section">
                          <strong>Skills to Learn:</strong>
                          <ul>
                            {phase.skills_to_learn.map((skill, i) => (
                              <li key={i}>{skill}</li>
                            ))}
                          </ul>
                        </div>

                        {phase.projects && (
                          <div className="phase-section">
                            <strong>Projects:</strong>
                            <ul>
                              {phase.projects.map((project, i) => (
                                <li key={i}>{project}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {phase.milestones && (
                          <div className="phase-section">
                            <strong>Milestones:</strong>
                            <ul>
                              {phase.milestones.map((milestone, i) => (
                                <li key={i}>{milestone}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {result.next_steps && (
            <div className="card">
              <h2 className="section-title">Next Steps</h2>
              <ul className="next-steps-list">
                {result.next_steps.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="action-buttons">
            <button onClick={resetForm} className="btn btn-secondary">
              Find Another Match
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default CareerTwin;
