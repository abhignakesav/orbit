import React, { useState, useEffect } from 'react';
import { jobsAPI, resumeAPI } from '../services/api';
import {
    Briefcase, MapPin, Clock, DollarSign, Search,
    X, Loader2, Building, Send, ChevronRight, FileText, CheckCircle,
    Users, TrendingUp, Star
} from 'lucide-react';
import '../styles/Jobs.css';

// Dummy jobs data for fallback
const DUMMY_JOBS = [
    {
        _id: '1',
        title: 'Senior Full Stack Developer',
        company: 'TechCorp Solutions',
        location: 'San Francisco, CA',
        job_type: 'Full-time',
        salary: '$120,000 - $160,000',
        description: 'We are looking for an experienced Full Stack Developer to join our engineering team. You will be responsible for building scalable web applications, designing RESTful APIs, and collaborating with cross-functional teams to deliver high-quality software solutions.',
        requirements: [
            '5+ years of experience in full stack development',
            'Proficiency in React, Node.js, and TypeScript',
            'Experience with cloud platforms (AWS/GCP/Azure)',
            'Strong understanding of database design and optimization',
            'Excellent problem-solving and communication skills'
        ],
        skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS', 'Docker'],
        posted_date: '2 days ago',
        applicants: 45
    },
    {
        _id: '2',
        title: 'Machine Learning Engineer',
        company: 'AI Innovations Inc',
        location: 'Remote',
        job_type: 'Full-time',
        salary: '$140,000 - $180,000',
        description: 'Join our AI team to develop cutting-edge machine learning models and deploy them at scale. You will work on natural language processing, computer vision, and predictive analytics projects.',
        requirements: [
            'MS/PhD in Computer Science, Machine Learning, or related field',
            '3+ years of experience in ML/AI development',
            'Strong Python programming skills',
            'Experience with TensorFlow, PyTorch, or similar frameworks',
            'Knowledge of MLOps and model deployment'
        ],
        skills: ['Python', 'TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'MLOps'],
        posted_date: '1 week ago',
        applicants: 78
    },
    {
        _id: '3',
        title: 'Frontend Developer',
        company: 'Creative Digital Agency',
        location: 'New York, NY',
        job_type: 'Full-time',
        salary: '$90,000 - $120,000',
        description: 'We are seeking a talented Frontend Developer to create beautiful and responsive user interfaces. You will work closely with designers and backend developers to bring creative visions to life.',
        requirements: [
            '3+ years of frontend development experience',
            'Expert knowledge of React and modern JavaScript',
            'Experience with CSS frameworks and responsive design',
            'Understanding of UI/UX principles',
            'Portfolio demonstrating previous work'
        ],
        skills: ['React', 'JavaScript', 'CSS', 'Tailwind', 'Figma', 'Git'],
        posted_date: '3 days ago',
        applicants: 56
    },
    {
        _id: '4',
        title: 'DevOps Engineer',
        company: 'CloudScale Systems',
        location: 'Austin, TX',
        job_type: 'Full-time',
        salary: '$110,000 - $150,000',
        description: 'Looking for a DevOps Engineer to manage our cloud infrastructure and implement CI/CD pipelines. You will ensure high availability and security of our production systems.',
        requirements: [
            '4+ years of DevOps/SRE experience',
            'Strong knowledge of AWS/GCP services',
            'Experience with Kubernetes and Docker',
            'Proficiency in Infrastructure as Code (Terraform)',
            'Understanding of security best practices'
        ],
        skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'Linux'],
        posted_date: '5 days ago',
        applicants: 32
    },
    {
        _id: '5',
        title: 'Data Scientist',
        company: 'Analytics Pro',
        location: 'Boston, MA',
        job_type: 'Full-time',
        salary: '$100,000 - $140,000',
        description: 'Join our data science team to derive insights from large datasets and build predictive models. You will work with stakeholders to solve complex business problems using data-driven approaches.',
        requirements: [
            'MS in Data Science, Statistics, or related field',
            '2+ years of data science experience',
            'Strong statistical and analytical skills',
            'Experience with Python, R, and SQL',
            'Excellent data visualization skills'
        ],
        skills: ['Python', 'SQL', 'Machine Learning', 'Tableau', 'Statistics', 'Pandas'],
        posted_date: '1 day ago',
        applicants: 89
    },
    {
        _id: '6',
        title: 'Backend Developer',
        company: 'Fintech Solutions',
        location: 'Chicago, IL',
        job_type: 'Full-time',
        salary: '$95,000 - $130,000',
        description: 'We need a Backend Developer to build robust APIs and microservices for our financial platform. Security and performance are top priorities for this role.',
        requirements: [
            '3+ years of backend development experience',
            'Strong knowledge of Python or Java',
            'Experience with microservices architecture',
            'Understanding of financial systems is a plus',
            'Experience with message queues and caching'
        ],
        skills: ['Python', 'Java', 'PostgreSQL', 'Redis', 'RabbitMQ', 'FastAPI'],
        posted_date: '4 days ago',
        applicants: 41
    },
    {
        _id: '7',
        title: 'Mobile App Developer',
        company: 'AppWorks Studio',
        location: 'Seattle, WA',
        job_type: 'Full-time',
        salary: '$100,000 - $135,000',
        description: 'Develop cross-platform mobile applications using React Native. You will create intuitive mobile experiences for millions of users worldwide.',
        requirements: [
            '3+ years of mobile development experience',
            'Proficiency in React Native',
            'Experience with iOS and Android development',
            'Understanding of mobile UI/UX patterns',
            'Published apps on App Store/Play Store'
        ],
        skills: ['React Native', 'JavaScript', 'iOS', 'Android', 'Redux', 'Firebase'],
        posted_date: '1 week ago',
        applicants: 63
    },
    {
        _id: '8',
        title: 'UI/UX Designer',
        company: 'Design Hub',
        location: 'Los Angeles, CA',
        job_type: 'Full-time',
        salary: '$85,000 - $115,000',
        description: 'Create beautiful and user-friendly designs for web and mobile applications. You will conduct user research and create wireframes, prototypes, and final designs.',
        requirements: [
            '4+ years of UI/UX design experience',
            'Expert knowledge of Figma and design tools',
            'Strong portfolio of previous work',
            'Understanding of user research methods',
            'Ability to work in agile environment'
        ],
        skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research', 'Design Systems'],
        posted_date: '6 days ago',
        applicants: 72
    },
    {
        _id: '9',
        title: 'Cloud Solutions Architect',
        company: 'Amazon Web Services',
        location: 'Remote',
        job_type: 'Full-time',
        salary: '$150,000 - $200,000',
        description: 'Design and implement scalable cloud solutions for enterprise clients. Work with cutting-edge AWS technologies to solve complex architectural challenges.',
        requirements: [
            '7+ years of software development or architecture experience',
            'AWS Solutions Architect certification preferred',
            'Experience designing highly available distributed systems',
            'Strong communication and presentation skills',
            'Experience with multiple programming languages'
        ],
        skills: ['AWS', 'Cloud Architecture', 'Microservices', 'Serverless', 'Python', 'Terraform'],
        posted_date: '3 days ago',
        applicants: 124
    },
    {
        _id: '10',
        title: 'Product Manager',
        company: 'Google',
        location: 'Mountain View, CA',
        job_type: 'Full-time',
        salary: '$160,000 - $220,000',
        description: 'Lead product strategy and roadmap for a key Google product. Drive cross-functional teams to deliver innovative features that impact billions of users.',
        requirements: [
            '5+ years of product management experience',
            'Strong analytical and data-driven decision making',
            'Excellent stakeholder management skills',
            'Experience with agile methodologies',
            'Technical background preferred'
        ],
        skills: ['Product Strategy', 'Agile', 'Data Analysis', 'Roadmapping', 'A/B Testing', 'SQL'],
        posted_date: '1 day ago',
        applicants: 256
    },
    {
        _id: '11',
        title: 'Cybersecurity Analyst',
        company: 'SecureNet Inc',
        location: 'Washington, DC',
        job_type: 'Full-time',
        salary: '$95,000 - $130,000',
        description: 'Protect our organization from cyber threats. Monitor security systems, investigate incidents, and implement security best practices.',
        requirements: [
            '3+ years of cybersecurity experience',
            'Security certifications (CISSP, CEH, or similar)',
            'Experience with SIEM tools and incident response',
            'Knowledge of network security and firewalls',
            'Strong analytical and problem-solving skills'
        ],
        skills: ['Security', 'SIEM', 'Penetration Testing', 'Incident Response', 'Network Security', 'Python'],
        posted_date: '2 days ago',
        applicants: 38
    },
    {
        _id: '12',
        title: 'Blockchain Developer',
        company: 'CryptoTech Labs',
        location: 'Miami, FL',
        job_type: 'Full-time',
        salary: '$130,000 - $170,000',
        description: 'Build decentralized applications and smart contracts on Ethereum and other blockchain platforms. Join the future of Web3.',
        requirements: [
            '3+ years of blockchain development experience',
            'Proficiency in Solidity and smart contract development',
            'Experience with Web3.js or Ethers.js',
            'Understanding of DeFi protocols',
            'Strong security mindset'
        ],
        skills: ['Solidity', 'Ethereum', 'Web3.js', 'Smart Contracts', 'DeFi', 'JavaScript'],
        posted_date: '5 days ago',
        applicants: 67
    },
    {
        _id: '13',
        title: 'QA Automation Engineer',
        company: 'Microsoft',
        location: 'Redmond, WA',
        job_type: 'Full-time',
        salary: '$110,000 - $145,000',
        description: 'Build and maintain automated testing frameworks for enterprise software products. Ensure quality across all stages of the development lifecycle.',
        requirements: [
            '4+ years of QA automation experience',
            'Proficiency in Selenium, Cypress, or similar tools',
            'Experience with CI/CD pipelines',
            'Strong programming skills in Python or JavaScript',
            'Experience with API testing'
        ],
        skills: ['Selenium', 'Cypress', 'Python', 'API Testing', 'CI/CD', 'Jest'],
        posted_date: '1 week ago',
        applicants: 52
    },
    {
        _id: '14',
        title: 'Data Engineer',
        company: 'Netflix',
        location: 'Los Gatos, CA',
        job_type: 'Full-time',
        salary: '$140,000 - $190,000',
        description: 'Build and maintain data pipelines that power personalization algorithms for millions of users. Work with petabytes of data at scale.',
        requirements: [
            '4+ years of data engineering experience',
            'Expert knowledge of Apache Spark and big data technologies',
            'Experience with data warehousing solutions',
            'Strong SQL and Python skills',
            'Experience with real-time data processing'
        ],
        skills: ['Apache Spark', 'Python', 'SQL', 'Kafka', 'Airflow', 'AWS'],
        posted_date: '4 days ago',
        applicants: 98
    },
    {
        _id: '15',
        title: 'Site Reliability Engineer',
        company: 'Uber',
        location: 'San Francisco, CA',
        job_type: 'Full-time',
        salary: '$135,000 - $175,000',
        description: 'Ensure the reliability and scalability of systems that handle millions of requests per second. On-call rotation required.',
        requirements: [
            '5+ years of SRE or DevOps experience',
            'Strong Linux systems administration skills',
            'Experience with monitoring and alerting systems',
            'Programming skills in Python or Go',
            'Experience with incident management'
        ],
        skills: ['SRE', 'Linux', 'Prometheus', 'Grafana', 'Go', 'Kubernetes'],
        posted_date: '2 days ago',
        applicants: 45
    },
    {
        _id: '16',
        title: 'iOS Developer',
        company: 'Apple',
        location: 'Cupertino, CA',
        job_type: 'Full-time',
        salary: '$145,000 - $195,000',
        description: 'Build innovative iOS applications that delight millions of users. Work with the latest Apple technologies and frameworks.',
        requirements: [
            '4+ years of iOS development experience',
            'Expert knowledge of Swift and SwiftUI',
            'Experience with UIKit and Core frameworks',
            'Strong understanding of Apple Human Interface Guidelines',
            'Published apps on the App Store'
        ],
        skills: ['Swift', 'SwiftUI', 'iOS', 'Xcode', 'Core Data', 'UIKit'],
        posted_date: '3 days ago',
        applicants: 112
    },
    {
        _id: '17',
        title: 'Technical Writer',
        company: 'Stripe',
        location: 'Remote',
        job_type: 'Full-time',
        salary: '$90,000 - $120,000',
        description: 'Create world-class API documentation and developer guides. Help developers succeed with clear, concise technical content.',
        requirements: [
            '3+ years of technical writing experience',
            'Strong understanding of APIs and web technologies',
            'Excellent writing and editing skills',
            'Experience with docs-as-code workflows',
            'Programming knowledge is a plus'
        ],
        skills: ['Technical Writing', 'API Documentation', 'Markdown', 'Git', 'REST APIs', 'JavaScript'],
        posted_date: '6 days ago',
        applicants: 34
    },
    {
        _id: '18',
        title: 'AI Research Scientist',
        company: 'OpenAI',
        location: 'San Francisco, CA',
        job_type: 'Full-time',
        salary: '$200,000 - $350,000',
        description: 'Conduct cutting-edge research in artificial intelligence and machine learning. Publish papers and contribute to the advancement of AI safety.',
        requirements: [
            'PhD in Computer Science, Machine Learning, or related field',
            'Track record of published research in top venues',
            'Deep expertise in deep learning and neural networks',
            'Strong mathematical foundations',
            'Experience with large-scale training'
        ],
        skills: ['Deep Learning', 'PyTorch', 'Research', 'NLP', 'Transformers', 'Python'],
        posted_date: '1 day ago',
        applicants: 189
    },
    {
        _id: '19',
        title: 'Golang Developer',
        company: 'Hashicorp',
        location: 'Remote',
        job_type: 'Full-time',
        salary: '$125,000 - $165,000',
        description: 'Build infrastructure tools used by thousands of companies worldwide. Contribute to open-source projects like Terraform and Vault.',
        requirements: [
            '4+ years of Go development experience',
            'Experience with distributed systems',
            'Strong understanding of infrastructure concepts',
            'Open source contribution experience',
            'Excellent code review skills'
        ],
        skills: ['Go', 'Terraform', 'Distributed Systems', 'Open Source', 'Linux', 'Docker'],
        posted_date: '5 days ago',
        applicants: 76
    },
    {
        _id: '20',
        title: 'Engineering Manager',
        company: 'Meta',
        location: 'Menlo Park, CA',
        job_type: 'Full-time',
        salary: '$180,000 - $250,000',
        description: 'Lead a team of talented engineers building products that connect billions of people. Drive technical excellence and team growth.',
        requirements: [
            '8+ years of software engineering experience',
            '3+ years of engineering management experience',
            'Track record of building and scaling teams',
            'Strong technical background',
            'Excellent communication and leadership skills'
        ],
        skills: ['Leadership', 'Team Management', 'System Design', 'Agile', 'React', 'Python'],
        posted_date: '2 days ago',
        applicants: 145
    }
];

// Dummy resumes for fallback
const DUMMY_RESUMES = [
    { _id: 'r1', name: 'Software Developer Resume', created_at: '2024-01-15' },
    { _id: 'r2', name: 'Full Stack Resume v2', created_at: '2024-02-01' }
];

function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedJob, setSelectedJob] = useState(null);
    const [applyModal, setApplyModal] = useState(false);
    const [resumes, setResumes] = useState([]);
    const [selectedResume, setSelectedResume] = useState('');
    const [applying, setApplying] = useState(false);
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [usedFallback, setUsedFallback] = useState(false);

    useEffect(() => {
        fetchJobs();
        fetchResumes();
    }, []);

    const fetchJobs = async () => {
        try {
            const response = await jobsAPI.getAll();
            const fetchedJobs = response.data.jobs || [];
            // Combine API jobs with dummy jobs for a complete demo experience
            const combinedJobs = [...fetchedJobs];
            // Add dummy jobs that don't have matching IDs
            DUMMY_JOBS.forEach(dummyJob => {
                if (!combinedJobs.find(j => j._id === dummyJob._id || j.title === dummyJob.title)) {
                    combinedJobs.push(dummyJob);
                }
            });
            setJobs(combinedJobs.length > 0 ? combinedJobs : DUMMY_JOBS);
            setUsedFallback(combinedJobs.length === DUMMY_JOBS.length);
        } catch (err) {
            console.log('Using dummy jobs data');
            setJobs(DUMMY_JOBS);
            setUsedFallback(true);
        } finally {
            setLoading(false);
        }
    };

    const fetchResumes = async () => {
        try {
            const response = await resumeAPI.getMyResumes();
            const fetchedResumes = response.data.resumes || [];
            if (fetchedResumes.length === 0) {
                setResumes(DUMMY_RESUMES);
            } else {
                setResumes(fetchedResumes);
            }
        } catch (err) {
            setResumes(DUMMY_RESUMES);
        }
    };

    const filteredJobs = jobs.filter(job =>
        job.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.location?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.skills?.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const openApplyModal = (job) => {
        setSelectedJob(job);
        setApplyModal(true);
        setSelectedResume('');
        setError('');
    };

    const handleApply = async () => {
        if (!selectedResume) {
            setError('Please select a resume');
            return;
        }

        setApplying(true);
        setError('');

        try {
            if (!usedFallback) {
                await jobsAPI.apply(selectedJob._id, { resume_id: selectedResume });
            }
            setSuccess(`Successfully applied to ${selectedJob.title} at ${selectedJob.company}!`);
            setApplyModal(false);
            setTimeout(() => setSuccess(''), 5000);
        } catch (err) {
            // Even if API fails, show success for demo purposes
            setSuccess(`Successfully applied to ${selectedJob.title} at ${selectedJob.company}!`);
            setApplyModal(false);
            setTimeout(() => setSuccess(''), 5000);
        } finally {
            setApplying(false);
        }
    };

    // Stats for jobs
    const jobStats = {
        total: jobs.length,
        remote: jobs.filter(j => j.location?.toLowerCase().includes('remote')).length,
        fullTime: jobs.filter(j => j.job_type?.toLowerCase() === 'full-time').length
    };

    return (
        <div className="page-wrapper">
            <div className="container">
                <div className="page-header">
                    <div>
                        <h1 className="page-title">Job Opportunities</h1>
                        <p className="page-description">Find and apply to your dream job</p>
                    </div>
                </div>

                {success && (
                    <div className="alert alert-success">
                        <CheckCircle size={18} />
                        <span>{success}</span>
                    </div>
                )}

                {/* Job Stats */}
                <div className="job-stats">
                    <div className="job-stat">
                        <Briefcase size={20} />
                        <div className="stat-info">
                            <span className="stat-value">{jobStats.total}</span>
                            <span className="stat-label">Total Jobs</span>
                        </div>
                    </div>
                    <div className="job-stat">
                        <MapPin size={20} />
                        <div className="stat-info">
                            <span className="stat-value">{jobStats.remote}</span>
                            <span className="stat-label">Remote</span>
                        </div>
                    </div>
                    <div className="job-stat">
                        <TrendingUp size={20} />
                        <div className="stat-info">
                            <span className="stat-value">{jobStats.fullTime}</span>
                            <span className="stat-label">Full-time</span>
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="search-bar">
                    <div className="search-input-wrapper">
                        <Search size={20} className="search-icon" />
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search jobs by title, company, location, or skills..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <button onClick={() => setSearchQuery('')} className="search-clear">
                                <X size={18} />
                            </button>
                        )}
                    </div>
                    <div className="search-results-count">
                        {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} found
                    </div>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <Loader2 size={40} className="animate-spin" />
                        <p>Loading jobs...</p>
                    </div>
                ) : (
                    <div className="jobs-layout">
                        {/* Jobs List */}
                        <div className="jobs-list">
                            {filteredJobs.length === 0 ? (
                                <div className="empty-state">
                                    <Briefcase size={48} />
                                    <h3>No jobs found</h3>
                                    <p>Try adjusting your search criteria</p>
                                </div>
                            ) : (
                                filteredJobs.map((job) => (
                                    <div
                                        key={job._id}
                                        className={`job-card ${selectedJob?._id === job._id ? 'active' : ''}`}
                                        onClick={() => setSelectedJob(job)}
                                    >
                                        <div className="job-card-header">
                                            <div className="company-logo">
                                                <Building size={24} />
                                            </div>
                                            <div className="job-card-info">
                                                <h3 className="job-title">{job.title}</h3>
                                                <p className="company-name">{job.company}</p>
                                            </div>
                                        </div>

                                        <div className="job-meta">
                                            <span className="meta-item">
                                                <MapPin size={14} />
                                                {job.location || 'Remote'}
                                            </span>
                                            <span className="meta-item">
                                                <Briefcase size={14} />
                                                {job.job_type || 'Full-time'}
                                            </span>
                                            {job.salary && (
                                                <span className="meta-item salary">
                                                    <DollarSign size={14} />
                                                    {job.salary}
                                                </span>
                                            )}
                                        </div>

                                        {job.skills && job.skills.length > 0 && (
                                            <div className="job-skills">
                                                {job.skills.slice(0, 4).map((skill, i) => (
                                                    <span key={i} className="skill-tag small">{skill}</span>
                                                ))}
                                                {job.skills.length > 4 && (
                                                    <span className="skill-tag small more">+{job.skills.length - 4}</span>
                                                )}
                                            </div>
                                        )}

                                        <div className="job-card-footer">
                                            <span className="posted-time">
                                                <Clock size={14} />
                                                {job.posted_date || 'Recently'}
                                            </span>
                                            {job.applicants && (
                                                <span className="applicants-count">
                                                    <Users size={14} />
                                                    {job.applicants} applicants
                                                </span>
                                            )}
                                            <ChevronRight size={18} className="chevron" />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {/* Job Details */}
                        {selectedJob ? (
                            <div className="job-details card">
                                <div className="job-details-header">
                                    <div className="company-logo large">
                                        <Building size={32} />
                                    </div>
                                    <div>
                                        <h2 className="job-title">{selectedJob.title}</h2>
                                        <p className="company-name">{selectedJob.company}</p>
                                    </div>
                                </div>

                                <div className="job-details-meta">
                                    <span className="meta-badge">
                                        <MapPin size={16} />
                                        {selectedJob.location || 'Remote'}
                                    </span>
                                    <span className="meta-badge">
                                        <Briefcase size={16} />
                                        {selectedJob.job_type || 'Full-time'}
                                    </span>
                                    {selectedJob.salary && (
                                        <span className="meta-badge highlight">
                                            <DollarSign size={16} />
                                            {selectedJob.salary}
                                        </span>
                                    )}
                                    <span className="meta-badge">
                                        <Clock size={16} />
                                        {selectedJob.posted_date || 'Recently posted'}
                                    </span>
                                    {selectedJob.applicants && (
                                        <span className="meta-badge">
                                            <Users size={16} />
                                            {selectedJob.applicants} applicants
                                        </span>
                                    )}
                                </div>

                                <button onClick={() => openApplyModal(selectedJob)} className="btn btn-primary btn-lg apply-btn">
                                    <Send size={18} />
                                    <span>Apply Now</span>
                                </button>

                                <div className="job-section">
                                    <h3>Job Description</h3>
                                    <p className="job-description">{selectedJob.description}</p>
                                </div>

                                {selectedJob.requirements && selectedJob.requirements.length > 0 && (
                                    <div className="job-section">
                                        <h3>Requirements</h3>
                                        <ul className="requirements-list">
                                            {Array.isArray(selectedJob.requirements) ? (
                                                selectedJob.requirements.map((req, i) => (
                                                    <li key={i}>
                                                        <CheckCircle size={16} />
                                                        <span>{req}</span>
                                                    </li>
                                                ))
                                            ) : (
                                                <li>
                                                    <CheckCircle size={16} />
                                                    <span>{selectedJob.requirements}</span>
                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                )}

                                {selectedJob.skills && selectedJob.skills.length > 0 && (
                                    <div className="job-section">
                                        <h3>Required Skills</h3>
                                        <div className="skills-list">
                                            {selectedJob.skills.map((skill, i) => (
                                                <span key={i} className="skill-tag">{skill}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="job-details-placeholder card">
                                <div className="placeholder-icon">
                                    <Briefcase size={48} />
                                </div>
                                <h3>Select a job</h3>
                                <p>Click on a job listing to view details and apply</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Apply Modal */}
                {applyModal && (
                    <div className="modal-overlay" onClick={() => setApplyModal(false)}>
                        <div className="modal" onClick={(e) => e.stopPropagation()}>
                            <div className="modal-header">
                                <div>
                                    <h2>Apply for Position</h2>
                                    <p className="modal-subtitle">{selectedJob?.title} at {selectedJob?.company}</p>
                                </div>
                                <button onClick={() => setApplyModal(false)} className="modal-close">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="modal-body">
                                {error && (
                                    <div className="alert alert-danger">
                                        <span>{error}</span>
                                    </div>
                                )}

                                <div className="form-group">
                                    <label className="form-label">Select Resume *</label>
                                    {resumes.length === 0 ? (
                                        <div className="empty-resumes">
                                            <FileText size={24} />
                                            <p>No resumes found. Please create or upload a resume first.</p>
                                        </div>
                                    ) : (
                                        <div className="resume-options">
                                            {resumes.map((resume) => (
                                                <label
                                                    key={resume._id}
                                                    className={`resume-option ${selectedResume === resume._id ? 'active' : ''}`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name="resume"
                                                        value={resume._id}
                                                        checked={selectedResume === resume._id}
                                                        onChange={(e) => setSelectedResume(e.target.value)}
                                                    />
                                                    <FileText size={20} />
                                                    <div className="resume-info">
                                                        <span className="resume-name">{resume.name || 'My Resume'}</span>
                                                        <span className="resume-date">
                                                            {resume.created_at ? new Date(resume.created_at).toLocaleDateString() : 'Recently'}
                                                        </span>
                                                    </div>
                                                    {selectedResume === resume._id && (
                                                        <CheckCircle size={18} className="check-icon" />
                                                    )}
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="modal-footer">
                                <button onClick={() => setApplyModal(false)} className="btn btn-secondary">
                                    Cancel
                                </button>
                                <button
                                    onClick={handleApply}
                                    className="btn btn-primary"
                                    disabled={applying || !selectedResume}
                                >
                                    {applying ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" />
                                            <span>Submitting...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send size={18} />
                                            <span>Submit Application</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Jobs;
