import React, { useState } from 'react';
import { interviewAPI } from '../services/api';
import './MockInterview.css';

function MockInterview() {
  const [step, setStep] = useState('setup'); // setup, interview, results
  const [interviewId, setInterviewId] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [setupData, setSetupData] = useState({
    role: 'Software Engineer',
    difficulty: 'medium',
    num_questions: 5,
  });

  const roles = [
    'Software Engineer',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'DevOps Engineer',
    'Mobile Developer',
  ];

  const startInterview = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await interviewAPI.start(setupData);
      setInterviewId(response.data.interview_id);
      setQuestions(response.data.questions);
      setStep('interview');
    } catch (err) {
      setError('Failed to start interview. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      setError('Please provide an answer');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await interviewAPI.submitAnswer(interviewId, {
        question_index: currentQuestion,
        user_answer: answer,
      });

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setAnswer('');
      } else {
        completeInterview();
      }
    } catch (err) {
      setError('Failed to submit answer. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const completeInterview = async () => {
    setLoading(true);

    try {
      const response = await interviewAPI.complete(interviewId);
      setResults(response.data);
      setStep('results');
    } catch (err) {
      setError('Failed to complete interview.');
    } finally {
      setLoading(false);
    }
  };

  const resetInterview = () => {
    setStep('setup');
    setInterviewId(null);
    setQuestions([]);
    setCurrentQuestion(0);
    setAnswer('');
    setResults(null);
    setError('');
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1 className="page-title">AI Mock Interview</h1>
        <p className="page-description">
          Practice interviews with AI-generated questions and get instant feedback
        </p>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {step === 'setup' && (
        <div className="interview-setup card">
          <h2 className="section-title">Interview Setup</h2>

          <div className="form-group">
            <label className="form-label">Select Role</label>
            <select
              className="form-control"
              value={setupData.role}
              onChange={(e) => setSetupData({ ...setupData, role: e.target.value })}
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Difficulty</label>
            <div className="difficulty-selector">
              {['easy', 'medium', 'hard'].map((diff) => (
                <label key={diff} className="difficulty-option">
                  <input
                    type="radio"
                    name="difficulty"
                    value={diff}
                    checked={setupData.difficulty === diff}
                    onChange={(e) =>
                      setSetupData({ ...setupData, difficulty: e.target.value })
                    }
                  />
                  <span className={`difficulty-badge ${diff}`}>
                    {diff.toUpperCase()}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Number of Questions</label>
            <input
              type="number"
              className="form-control"
              min="3"
              max="10"
              value={setupData.num_questions}
              onChange={(e) =>
                setSetupData({ ...setupData, num_questions: parseInt(e.target.value) })
              }
            />
          </div>

          <button
            onClick={startInterview}
            className="btn btn-primary btn-lg"
            disabled={loading}
          >
            {loading ? 'Starting Interview...' : 'Start Interview'}
          </button>
        </div>
      )}

      {step === 'interview' && questions.length > 0 && (
        <div className="interview-session">
          <div className="interview-progress card">
            <div className="progress-info">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="badge badge-primary">
                {questions[currentQuestion].type}
              </span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <div className="question-card card">
            <h3 className="question-text">{questions[currentQuestion].question}</h3>

            <div className="form-group">
              <label className="form-label">Your Answer</label>
              <textarea
                className="form-control"
                rows="8"
                placeholder="Type your answer here..."
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
              />
            </div>

            <button
              onClick={submitAnswer}
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading
                ? 'Submitting...'
                : currentQuestion < questions.length - 1
                ? 'Next Question'
                : 'Finish Interview'}
            </button>
          </div>
        </div>
      )}

      {step === 'results' && results && (
        <div className="interview-results">
          <div className="card">
            <h2 className="section-title">Interview Results</h2>

            <div className="overall-score">
              <div className="score-display-large">
                <div className="score-value">{results.overall_score.toFixed(1)}</div>
                <div className="score-label">Overall Score</div>
              </div>
            </div>

            <div className="results-summary">
              <div className="summary-item">
                <strong>Performance:</strong>
                <span>{results.summary.performance_level}</span>
              </div>
              <div className="summary-item">
                <strong>Questions Answered:</strong>
                <span>
                  {results.answered_questions} / {results.total_questions}
                </span>
              </div>
            </div>

            {results.summary.key_strengths && (
              <div className="feedback-section">
                <h3>Strengths</h3>
                <ul>
                  {results.summary.key_strengths.map((strength, index) => (
                    <li key={index}>{strength}</li>
                  ))}
                </ul>
              </div>
            )}

            {results.summary.areas_to_improve && (
              <div className="feedback-section">
                <h3>Areas to Improve</h3>
                <ul>
                  {results.summary.areas_to_improve.map((area, index) => (
                    <li key={index}>{area}</li>
                  ))}
                </ul>
              </div>
            )}

            <button onClick={resetInterview} className="btn btn-primary btn-lg">
              Start New Interview
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MockInterview;
