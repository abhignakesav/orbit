import React, { useState, useEffect, useRef } from 'react';
import { interviewAPI } from '../services/api';
import {
    Play, RotateCcw, Mic, MicOff, Target, AlertCircle,
    CheckCircle, Loader2, ChevronRight, Trophy, TrendingUp, TrendingDown,
    Volume2, VolumeX, Keyboard
} from 'lucide-react';
import '../styles/MockInterview.css';

function MockInterview() {
    const [step, setStep] = useState('setup');
    const [interviewId, setInterviewId] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answer, setAnswer] = useState('');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Microphone states
    const [isRecording, setIsRecording] = useState(false);
    const [isSpeechSupported, setIsSpeechSupported] = useState(false);
    const [inputMode, setInputMode] = useState('keyboard'); // 'keyboard' or 'voice'
    const [micPermission, setMicPermission] = useState('unknown'); // 'granted', 'denied', 'unknown'
    const [interimTranscript, setInterimTranscript] = useState('');
    const recognitionRef = useRef(null);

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

    const difficulties = [
        { id: 'easy', label: 'Easy', color: 'success', desc: 'Basic concepts & fundamentals' },
        { id: 'medium', label: 'Medium', color: 'warning', desc: 'Intermediate level questions' },
        { id: 'hard', label: 'Hard', color: 'danger', desc: 'Advanced & complex scenarios' },
    ];

    // Initialize Speech Recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (SpeechRecognition) {
            setIsSpeechSupported(true);
            recognitionRef.current = new SpeechRecognition();
            recognitionRef.current.continuous = true;
            recognitionRef.current.interimResults = true;
            recognitionRef.current.lang = 'en-US';

            recognitionRef.current.onresult = (event) => {
                let finalTranscript = '';
                let interim = '';

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript;
                    if (event.results[i].isFinal) {
                        finalTranscript += transcript + ' ';
                    } else {
                        interim += transcript;
                    }
                }

                if (finalTranscript) {
                    setAnswer(prev => prev + finalTranscript);
                }
                setInterimTranscript(interim);
            };

            recognitionRef.current.onerror = (event) => {
                console.error('Speech recognition error:', event.error);
                if (event.error === 'not-allowed') {
                    setMicPermission('denied');
                    setError('Microphone access denied. Please allow microphone access in your browser settings.');
                } else if (event.error === 'no-speech') {
                    // Don't show error for no speech, just stop recording
                    setIsRecording(false);
                } else {
                    setError(`Speech recognition error: ${event.error}`);
                }
                setIsRecording(false);
            };

            recognitionRef.current.onend = () => {
                if (isRecording) {
                    // Restart if still in recording mode (for continuous recording)
                    try {
                        recognitionRef.current.start();
                    } catch (e) {
                        setIsRecording(false);
                    }
                }
            };
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
        };
    }, [isRecording]);

    // Check microphone permission
    const checkMicPermission = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            stream.getTracks().forEach(track => track.stop());
            setMicPermission('granted');
            return true;
        } catch (err) {
            setMicPermission('denied');
            setError('Microphone access denied. Please allow microphone access to use voice input.');
            return false;
        }
    };

    // Start recording
    const startRecording = async () => {
        if (!isSpeechSupported) {
            setError('Speech recognition is not supported in your browser. Please use Chrome or Edge.');
            return;
        }

        if (micPermission !== 'granted') {
            const hasPermission = await checkMicPermission();
            if (!hasPermission) return;
        }

        setError('');
        setInterimTranscript('');
        setIsRecording(true);

        try {
            recognitionRef.current.start();
        } catch (e) {
            if (e.message.includes('already started')) {
                // Already started, ignore
            } else {
                setError('Failed to start recording. Please try again.');
                setIsRecording(false);
            }
        }
    };

    // Stop recording
    const stopRecording = () => {
        setIsRecording(false);
        setInterimTranscript('');
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }
    };

    // Toggle recording
    const toggleRecording = () => {
        if (isRecording) {
            stopRecording();
        } else {
            startRecording();
        }
    };

    // Switch input mode
    const switchInputMode = (mode) => {
        if (isRecording) {
            stopRecording();
        }
        setInputMode(mode);
    };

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

        // Stop recording if active
        if (isRecording) {
            stopRecording();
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
                setInterimTranscript('');
            } else {
                completeInterview();
            }
        } catch (err) {
            setError('Failed to submit answer. Please try again.');
            setLoading(false);
        }
    };

    const completeInterview = async () => {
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
        setIsRecording(false);
        setInterimTranscript('');
        setInputMode('keyboard');
    };

    const getScoreColor = (score) => {
        if (score >= 80) return 'success';
        if (score >= 60) return 'warning';
        return 'danger';
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <h1 className="page-title">AI Mock Interview</h1>
                    <p className="page-description">
                        Practice with AI-generated questions and get instant feedback on your responses
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger">
                        <AlertCircle size={18} />
                        <span>{error}</span>
                    </div>
                )}

                {/* Setup Step */}
                {step === 'setup' && (
                    <div className="interview-setup">
                        <div className="setup-card card">
                            <div className="setup-header">
                                <div className="setup-icon">
                                    <Mic size={32} />
                                </div>
                                <h2>Configure Your Interview</h2>
                                <p>Customize your mock interview experience</p>
                            </div>

                            <div className="setup-form">
                                <div className="form-group">
                                    <label className="form-label">Target Role</label>
                                    <select
                                        className="form-control"
                                        value={setupData.role}
                                        onChange={(e) => setSetupData({ ...setupData, role: e.target.value })}
                                    >
                                        {roles.map((role) => (
                                            <option key={role} value={role}>{role}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Difficulty Level</label>
                                    <div className="difficulty-options">
                                        {difficulties.map((diff) => (
                                            <label
                                                key={diff.id}
                                                className={`difficulty-option ${diff.color} ${setupData.difficulty === diff.id ? 'active' : ''}`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="difficulty"
                                                    value={diff.id}
                                                    checked={setupData.difficulty === diff.id}
                                                    onChange={(e) => setSetupData({ ...setupData, difficulty: e.target.value })}
                                                />
                                                <span className="diff-label">{diff.label}</span>
                                                <span className="diff-desc">{diff.desc}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label className="form-label">Number of Questions</label>
                                    <div className="question-count">
                                        {[3, 5, 7, 10].map((num) => (
                                            <button
                                                key={num}
                                                type="button"
                                                className={`count-btn ${setupData.num_questions === num ? 'active' : ''}`}
                                                onClick={() => setSetupData({ ...setupData, num_questions: num })}
                                            >
                                                {num}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={startInterview}
                                    className="btn btn-primary btn-lg btn-block"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" />
                                            <span>Preparing Interview...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Play size={20} />
                                            <span>Start Interview</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        <div className="setup-tips card">
                            <h3>Interview Tips</h3>
                            <ul>
                                <li>Take your time to understand the question before answering</li>
                                <li>Structure your answers clearly with examples</li>
                                <li>For technical questions, explain your thought process</li>
                                <li>Be specific and avoid generic answers</li>
                                <li>Use the microphone feature to practice verbal communication</li>
                            </ul>

                            {isSpeechSupported && (
                                <div className="mic-feature-info">
                                    <div className="feature-badge">
                                        <Mic size={16} />
                                        <span>Voice Input Available</span>
                                    </div>
                                    <p>Use your microphone to answer questions verbally, just like a real interview!</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Interview Step */}
                {step === 'interview' && questions.length > 0 && (
                    <div className="interview-session">
                        <div className="interview-progress card">
                            <div className="progress-header">
                                <span className="progress-text">
                                    Question {currentQuestion + 1} of {questions.length}
                                </span>
                                <span className={`badge badge-${questions[currentQuestion].type === 'Technical' ? 'info' : 'primary'}`}>
                                    {questions[currentQuestion].type}
                                </span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-fill"
                                    style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="question-card card">
                            <div className="question-number">Q{currentQuestion + 1}</div>
                            <h2 className="question-text">{questions[currentQuestion].question}</h2>

                            <div className="answer-section">
                                <div className="answer-header">
                                    <label className="form-label">Your Answer</label>

                                    {/* Input Mode Toggle */}
                                    {isSpeechSupported && (
                                        <div className="input-mode-toggle">
                                            <button
                                                className={`mode-btn ${inputMode === 'keyboard' ? 'active' : ''}`}
                                                onClick={() => switchInputMode('keyboard')}
                                                title="Type your answer"
                                            >
                                                <Keyboard size={18} />
                                                <span>Type</span>
                                            </button>
                                            <button
                                                className={`mode-btn ${inputMode === 'voice' ? 'active' : ''}`}
                                                onClick={() => switchInputMode('voice')}
                                                title="Speak your answer"
                                            >
                                                <Mic size={18} />
                                                <span>Speak</span>
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Voice Input UI */}
                                {inputMode === 'voice' && isSpeechSupported && (
                                    <div className="voice-input-section">
                                        <div className={`mic-control ${isRecording ? 'recording' : ''}`}>
                                            <button
                                                className={`mic-button ${isRecording ? 'active' : ''}`}
                                                onClick={toggleRecording}
                                                disabled={loading}
                                            >
                                                <div className="mic-button-inner">
                                                    {isRecording ? (
                                                        <MicOff size={32} />
                                                    ) : (
                                                        <Mic size={32} />
                                                    )}
                                                </div>
                                                {isRecording && (
                                                    <div className="pulse-ring"></div>
                                                )}
                                            </button>
                                            <div className="mic-status">
                                                {isRecording ? (
                                                    <>
                                                        <span className="recording-indicator"></span>
                                                        <span>Recording... Click to stop</span>
                                                    </>
                                                ) : (
                                                    <span>Click to start speaking</span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Live transcript preview */}
                                        {isRecording && interimTranscript && (
                                            <div className="interim-transcript">
                                                <Volume2 size={16} />
                                                <span>{interimTranscript}</span>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Text Area for Answer */}
                                <div className="answer-textarea-wrapper">
                                    <textarea
                                        className="form-control answer-input"
                                        rows="8"
                                        placeholder={inputMode === 'voice'
                                            ? "Your spoken answer will appear here. You can also edit it manually."
                                            : "Type your answer here... Be detailed and provide examples where applicable."
                                        }
                                        value={answer}
                                        onChange={(e) => setAnswer(e.target.value)}
                                    />
                                    {answer && (
                                        <div className="word-count">
                                            {answer.split(/\s+/).filter(Boolean).length} words
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="question-actions">
                                {isRecording && (
                                    <button
                                        onClick={stopRecording}
                                        className="btn btn-secondary"
                                    >
                                        <MicOff size={18} />
                                        <span>Stop Recording</span>
                                    </button>
                                )}
                                <button
                                    onClick={submitAnswer}
                                    className="btn btn-primary btn-lg"
                                    disabled={loading || !answer.trim()}
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 size={20} className="animate-spin" />
                                            <span>Submitting...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>{currentQuestion < questions.length - 1 ? 'Next Question' : 'Finish Interview'}</span>
                                            <ChevronRight size={20} />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Results Step */}
                {step === 'results' && results && (
                    <div className="interview-results">
                        <div className="results-hero card">
                            <div className="hero-icon">
                                <Trophy size={48} />
                            </div>
                            <h2>Interview Complete!</h2>
                            <div className={`score-display ${getScoreColor(results.overall_score)}`}>
                                <span className="score-value">{results.overall_score.toFixed(0)}</span>
                                <span className="score-label">Overall Score</span>
                            </div>
                            <p className="performance-level">{results.summary.performance_level}</p>
                        </div>

                        <div className="results-grid">
                            <div className="card">
                                <h3 className="card-title">
                                    <Target size={20} />
                                    Summary
                                </h3>
                                <div className="summary-stats">
                                    <div className="summary-stat">
                                        <span className="stat-num">{results.answered_questions}</span>
                                        <span className="stat-label">Questions Answered</span>
                                    </div>
                                    <div className="summary-stat">
                                        <span className="stat-num">{results.total_questions}</span>
                                        <span className="stat-label">Total Questions</span>
                                    </div>
                                </div>
                            </div>

                            {results.summary.key_strengths?.length > 0 && (
                                <div className="card">
                                    <h3 className="card-title strengths">
                                        <TrendingUp size={20} />
                                        Key Strengths
                                    </h3>
                                    <ul className="feedback-list">
                                        {results.summary.key_strengths.map((strength, index) => (
                                            <li key={index}>
                                                <CheckCircle size={16} />
                                                <span>{strength}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {results.summary.areas_to_improve?.length > 0 && (
                                <div className="card">
                                    <h3 className="card-title improvements">
                                        <TrendingDown size={20} />
                                        Areas to Improve
                                    </h3>
                                    <ul className="feedback-list improve">
                                        {results.summary.areas_to_improve.map((area, index) => (
                                            <li key={index}>
                                                <AlertCircle size={16} />
                                                <span>{area}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        <div className="results-actions">
                            <button onClick={resetInterview} className="btn btn-primary btn-lg">
                                <RotateCcw size={20} />
                                <span>Start New Interview</span>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default MockInterview;
