import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    signup: (data) => api.post('/api/auth/signup', data),
    login: (data) => api.post('/api/auth/login', data),
    getMe: () => api.get('/api/auth/me'),
    updateProfile: (data) => api.put('/api/auth/profile', data),
};

// Resume API
export const resumeAPI = {
    uploadAndAnalyze: (formData) =>
        api.post('/api/resume/upload-analyze', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        }),
    create: (data) => api.post('/api/resume/create', data),
    getMyResumes: () => api.get('/api/resume/my-resumes'),
    getResume: (id) => api.get(`/api/resume/${id}`),
    updateResume: (id, data) => api.put(`/api/resume/${id}`, data),
    deleteResume: (id) => api.delete(`/api/resume/${id}`),
    matchJobs: (id) => api.post(`/api/resume/match-jobs/${id}`),
};

// Interview API
export const interviewAPI = {
    start: (data) => api.post('/api/interview/start', data),
    submitAnswer: (id, data) => api.post(`/api/interview/${id}/answer`, data),
    complete: (id) => api.post(`/api/interview/${id}/complete`),
    getMyInterviews: () => api.get('/api/interview/my-interviews'),
    getInterview: (id) => api.get(`/api/interview/${id}`),
};

// Career Twin API
export const careerTwinAPI = {
    find: (data) => api.post('/api/career-twin/find', data),
    findTopMatches: (data, topN = 3) =>
        api.post(`/api/career-twin/find-top-matches?top_n=${topN}`, data),
    findFromProfile: () => api.get('/api/career-twin/find-from-profile'),
};

// Career Path API
export const careerPathAPI = {
    generate: (data) => api.post('/api/career-path/generate', data),
};

// Analytics API
export const analyticsAPI = {
    getDashboard: () => api.get('/api/analytics/dashboard'),
    getSkillGrowth: () => api.get('/api/analytics/skill-growth'),
    getInterviewPerformance: () => api.get('/api/analytics/interview-performance'),
};

// Jobs API
export const jobsAPI = {
    getAll: (skip = 0, limit = 20) => api.get(`/api/jobs/?skip=${skip}&limit=${limit}`),
    getJob: (id) => api.get(`/api/jobs/${id}`),
    apply: (jobId, resumeId) => api.post(`/api/jobs/${jobId}/apply?resume_id=${resumeId}`),
    getMyApplications: () => api.get('/api/jobs/my/applications'),
};

// Recruiter API
export const recruiterAPI = {
    postJob: (data) => api.post('/api/recruiter/jobs', data),
    getMyJobs: () => api.get('/api/recruiter/jobs'),
    getJob: (id) => api.get(`/api/recruiter/jobs/${id}`),
    updateJob: (id, data) => api.put(`/api/recruiter/jobs/${id}`, data),
    deleteJob: (id) => api.delete(`/api/recruiter/jobs/${id}`),
    getApplicants: (id) => api.get(`/api/recruiter/jobs/${id}/applicants`),
    updateApplicationStatus: (id, status) => api.put(`/api/recruiter/applications/${id}`, { status }),
};

export default api;
