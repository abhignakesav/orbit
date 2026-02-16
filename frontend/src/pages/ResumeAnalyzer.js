import React, { useState } from 'react';
import { resumeAPI } from '../services/api';
import { Upload, FileText, Sparkles, CheckCircle, XCircle, AlertCircle, Loader2, Zap, Brain } from 'lucide-react';
import '../styles/ResumeAnalyzer.css';

function ResumeAnalyzer() {
    const [file, setFile] = useState(null);
    const [mode, setMode] = useState('standard');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');
    const [dragActive, setDragActive] = useState(false);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const droppedFile = e.dataTransfer.files[0];
        validateAndSetFile(droppedFile);
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        validateAndSetFile(selectedFile);
    };

    const validateAndSetFile = (selectedFile) => {
        if (selectedFile) {
            if (selectedFile.type === 'application/pdf' || selectedFile.name.endsWith('.docx')) {
                setFile(selectedFile);
                setError('');
                setResult(null);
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
            setError(err.response?.data?.detail || 'Failed to analyze resume. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 80) return 'success';
        if (score >= 60) return 'warning';
        return 'danger';
    };

    const getScoreGradient = (score) => {
        if (score >= 80) return 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        if (score >= 60) return 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
        return 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">Resume Analyzer</h1>
                    <p className="page-description">
                        Upload your resume for instant ATS scoring and AI-powered feedback
                    </p>
                </div>

                <div className="analyzer-layout">
                    {/* Upload Section */}
                    <div className="upload-section">
                        <div className="card">
                            <h2 className="card-title">Upload Resume</h2>

                            <form onSubmit={handleSubmit}>
                                <div
                                    className={`dropzone ${dragActive ? 'active' : ''} ${file ? 'has-file' : ''}`}
                                    onDragEnter={handleDrag}
                                    onDragLeave={handleDrag}
                                    onDragOver={handleDrag}
                                    onDrop={handleDrop}
                                >
                                    <input
                                        type="file"
                                        accept=".pdf,.docx"
                                        onChange={handleFileChange}
                                        className="dropzone-input"
                                        id="file-upload"
                                    />
                                    <label htmlFor="file-upload" className="dropzone-label">
                                        {file ? (
                                            <div className="file-preview">
                                                <FileText size={48} className="file-icon" />
                                                <p className="file-name">{file.name}</p>
                                                <p className="file-size">{(file.size / 1024).toFixed(1)} KB</p>
                                            </div>
                                        ) : (
                                            <div className="dropzone-content">
                                                <Upload size={48} className="dropzone-icon" />
                                                <p className="dropzone-text">
                                                    Drag & drop your resume here or <span>browse</span>
                                                </p>
                                                <p className="dropzone-hint">Supports PDF and DOCX files</p>
                                            </div>
                                        )}
                                    </label>
                                </div>

                                <div className="mode-selector">
                                    <h3 className="mode-title">Analysis Mode</h3>
                                    <div className="mode-options">
                                        <label className={`mode-option ${mode === 'standard' ? 'active' : ''}`}>
                                            <input
                                                type="radio"
                                                name="mode"
                                                value="standard"
                                                checked={mode === 'standard'}
                                                onChange={(e) => setMode(e.target.value)}
                                            />
                                            <div className="mode-icon">
                                                <Zap size={24} />
                                            </div>
                                            <div className="mode-info">
                                                <span className="mode-name">Standard Mode</span>
                                                <span className="mode-desc">Rule-based analysis with keyword matching</span>
                                            </div>
                                        </label>

                                        <label className={`mode-option ${mode === 'ai' ? 'active' : ''}`}>
                                            <input
                                                type="radio"
                                                name="mode"
                                                value="ai"
                                                checked={mode === 'ai'}
                                                onChange={(e) => setMode(e.target.value)}
                                            />
                                            <div className="mode-icon ai">
                                                <Brain size={24} />
                                            </div>
                                            <div className="mode-info">
                                                <span className="mode-name">AI-Powered Mode</span>
                                                <span className="mode-desc">Deep semantic analysis with Gemini AI</span>
                                            </div>
                                        </label>
                                    </div>
                                </div>

                                {error && (
                                    <div className="alert alert-danger">
                                        <AlertCircle size={18} />
                                        <span>{error}</span>
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="btn btn-primary btn-lg btn-block"
                                    disabled={loading || !file}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" />
                                            <span>Analyzing...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles size={20} />
                                            <span>Analyze Resume</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Results Section */}
                    {result && (
                        <div className="results-section">
                            {/* ATS Score */}
                            <div className="card score-card">
                                <div className="score-header">
                                    <h2 className="card-title">ATS Score</h2>
                                    <span className={`score-badge ${getScoreColor(result.analysis.ats_score)}`}>
                                        {result.analysis.ats_score >= 80 ? 'Excellent' :
                                            result.analysis.ats_score >= 60 ? 'Good' : 'Needs Work'}
                                    </span>
                                </div>

                                <div className="score-display">
                                    <div
                                        className="score-ring"
                                        style={{ background: `conic-gradient(${getScoreGradient(result.analysis.ats_score)} ${result.analysis.ats_score * 3.6}deg, #e5e7eb ${result.analysis.ats_score * 3.6}deg)` }}
                                    >
                                        <div className="score-inner">
                                            <span className="score-value">{result.analysis.ats_score}</span>
                                            <span className="score-max">/100</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="score-breakdown">
                                    <div className="breakdown-item">
                                        <span className="breakdown-label">Format</span>
                                        <div className="breakdown-bar">
                                            <div className="breakdown-fill" style={{ width: `${result.analysis.format_score}%` }}></div>
                                        </div>
                                        <span className="breakdown-value">{result.analysis.format_score}</span>
                                    </div>
                                    <div className="breakdown-item">
                                        <span className="breakdown-label">Keywords</span>
                                        <div className="breakdown-bar">
                                            <div className="breakdown-fill" style={{ width: `${result.analysis.keyword_match_score}%` }}></div>
                                        </div>
                                        <span className="breakdown-value">{result.analysis.keyword_match_score}</span>
                                    </div>
                                    <div className="breakdown-item">
                                        <span className="breakdown-label">Sections</span>
                                        <div className="breakdown-bar">
                                            <div className="breakdown-fill" style={{ width: `${result.analysis.section_completeness_score}%` }}></div>
                                        </div>
                                        <span className="breakdown-value">{result.analysis.section_completeness_score}</span>
                                    </div>
                                    <div className="breakdown-item">
                                        <span className="breakdown-label">Skills</span>
                                        <div className="breakdown-bar">
                                            <div className="breakdown-fill" style={{ width: `${result.analysis.skill_match_score}%` }}></div>
                                        </div>
                                        <span className="breakdown-value">{result.analysis.skill_match_score}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Extracted Skills */}
                            <div className="card">
                                <h2 className="card-title">Extracted Skills</h2>
                                <div className="skills-list">
                                    {result.analysis.extracted_skills.map((skill, index) => (
                                        <span key={index} className="skill-tag">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Missing Skills */}
                            {result.analysis.missing_skills?.length > 0 && (
                                <div className="card">
                                    <h2 className="card-title">
                                        <AlertCircle size={20} className="title-icon warning" />
                                        Missing Skills
                                    </h2>
                                    <div className="skills-list">
                                        {result.analysis.missing_skills.map((skill, index) => (
                                            <span key={index} className="skill-tag warning">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Section Completeness */}
                            <div className="card">
                                <h2 className="card-title">Section Analysis</h2>
                                <div className="checklist">
                                    {Object.entries(result.analysis.section_completeness).map(([section, present]) => (
                                        <div key={section} className={`checklist-item ${present ? 'present' : 'missing'}`}>
                                            {present ? <CheckCircle size={18} /> : <XCircle size={18} />}
                                            <span>{section.replace('_', ' ')}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Suggestions */}
                            <div className="card">
                                <h2 className="card-title">
                                    <Sparkles size={20} className="title-icon" />
                                    Suggestions
                                </h2>
                                <ul className="suggestions-list">
                                    {result.analysis.suggestions.map((suggestion, index) => (
                                        <li key={index}>{suggestion}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* AI Feedback */}
                            {result.analysis.semantic_feedback && (
                                <div className="card ai-feedback-card">
                                    <h2 className="card-title">
                                        <Brain size={20} className="title-icon ai" />
                                        AI Feedback
                                    </h2>
                                    <div className="ai-feedback-content">
                                        {result.analysis.semantic_feedback}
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

export default ResumeAnalyzer;
