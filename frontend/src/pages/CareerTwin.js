import React, { useState } from 'react';
import { careerTwinAPI } from '../services/api';
import './CareerTwin.css';

function CareerTwin() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const findCareerTwin = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await careerTwinAPI.findFromProfile();
      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          'Failed to find career twin. Please update your profile with skills first.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Career Twin Finder</h1>
        <p className="page-description">
          Find your career match and get a personalized learning roadmap
        </p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {!result && (
        <div className="card text-center">
          <h2>Discover Your Career Twin</h2>
          <p>
            We'll analyze your skills and interests to find the best career match for you.
          </p>
          <button
            onClick={findCareerTwin}
            className="btn btn-primary btn-lg"
            disabled={loading}
          >
            {loading ? 'Finding Match...' : 'Find My Career Twin'}
          </button>
        </div>
      )}

      {result && (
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
                <h3>Matched Skills</h3>
                <div className="skills-list">
                  {result.career_twin.matched_skills.map((skill, index) => (
                    <span key={index} className="badge badge-success">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="skills-section">
                <h3>Missing Skills</h3>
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

          <button onClick={() => setResult(null)} className="btn btn-secondary">
            Find Another Match
          </button>
        </div>
      )}
    </div>
  );
}

export default CareerTwin;
