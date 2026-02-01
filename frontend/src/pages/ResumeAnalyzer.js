import React, { useState } from 'react';
import { resumeAPI } from '../services/api';
import './ResumeAnalyzer.css';

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [mode, setMode] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (
        selectedFile.type === 'application/pdf' ||
        selectedFile.name.endsWith('.docx')
      ) {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload a PDF or DOCX file');
        setFile(null);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('mode', mode);

    try {
      const response = await resumeAPI.uploadAndAnalyze(formData);
      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Failed to analyze resume. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'danger';
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">Resume Analyzer</h1>
        <p className="page-description">
          Upload your resume to get instant ATS score and detailed feedback
        </p>
      </div>

      <div className="analyzer-grid">
        <div className="upload-section card">
          <h2 className="section-title">Upload Resume</h2>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Select File (PDF or DOCX)</label>
              <input
                type="file"
                accept=".pdf,.docx"
                onChange={handleFileChange}
                className="form-control"
              />
              {file && (
                <p className="success-message">
                  Selected: {file.name}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Analysis Mode</label>
              <div className="mode-selector">
                <label className="mode-option">
                  <input
                    type="radio"
                    name="mode"
                    value="standard"
                    checked={mode === 'standard'}
                    onChange={(e) => setMode(e.target.value)}
                  />
                  <div className="mode-content">
                    <strong>Standard Mode</strong>
                    <span>Rule-based analysis with keyword matching</span>
                  </div>
                </label>

                <label className="mode-option">
                  <input
                    type="radio"
                    name="mode"
                    value="ai"
                    checked={mode === 'ai'}
                    onChange={(e) => setMode(e.target.value)}
                  />
                  <div className="mode-content">
                    <strong>AI-Powered Mode</strong>
                    <span>Deep semantic analysis with Gemini AI</span>
                  </div>
                </label>
              </div>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading || !file}
            >
              {loading ? 'Analyzing...' : 'Analyze Resume'}
            </button>
          </form>
        </div>

        {result && (
          <div className="results-section">
            <div className="card">
              <h2 className="section-title">ATS Score</h2>
              <div className="score-display">
                <div
                  className={`score-gauge score-${getScoreColor(
                    result.analysis.ats_score
                  )}`}
                >
                  <div className="score-value">
                    {result.analysis.ats_score}
                  </div>
                  <div className="score-label">out of 100</div>
                </div>
              </div>

              <div className="score-breakdown">
                <div className="score-item">
                  <span>Format Score:</span>
                  <strong>{result.analysis.format_score}</strong>
                </div>
                <div className="score-item">
                  <span>Keyword Match:</span>
                  <strong>{result.analysis.keyword_match_score}</strong>
                </div>
                <div className="score-item">
                  <span>Section Completeness:</span>
                  <strong>{result.analysis.section_completeness_score}</strong>
                </div>
                <div className="score-item">
                  <span>Skill Match:</span>
                  <strong>{result.analysis.skill_match_score}</strong>
                </div>
              </div>
            </div>

            <div className="card">
              <h2 className="section-title">Extracted Skills</h2>
              <div className="skills-list">
                {result.analysis.extracted_skills.map((skill, index) => (
                  <span key={index} className="badge badge-primary">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {result.analysis.missing_skills &&
              result.analysis.missing_skills.length > 0 && (
                <div className="card">
                  <h2 className="section-title">Missing Skills</h2>
                  <div className="skills-list">
                    {result.analysis.missing_skills.map((skill, index) => (
                      <span key={index} className="badge badge-warning">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            <div className="card">
              <h2 className="section-title">Suggestions</h2>
              <ul className="suggestions-list">
                {result.analysis.suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            </div>

            {result.analysis.semantic_feedback && (
              <div className="card">
                <h2 className="section-title">AI Feedback</h2>
                <div className="ai-feedback">
                  {result.analysis.semantic_feedback}
                </div>
              </div>
            )}

            <div className="card">
              <h2 className="section-title">Section Completeness</h2>
              <div className="section-checklist">
                {Object.entries(result.analysis.section_completeness).map(
                  ([section, present]) => (
                    <div key={section} className="checklist-item">
                      <span className={`check-icon ${present ? 'present' : 'missing'}`}>
                        {present ? '✓' : '✗'}
                      </span>
                      <span>{section.replace('_', ' ')}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeAnalyzer;
