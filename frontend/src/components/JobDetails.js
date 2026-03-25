import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [similarJobs, setSimilarJobs] = useState([]);

  useEffect(() => {
    // Mock API call - In real app, fetch from backend
    setTimeout(() => {
      // Mock job data
      const mockJob = {
        id: parseInt(id),
        title: 'Senior Frontend Developer',
        company: 'Tech Corp',
        companyLogo: '🏢',
        location: 'New York, NY',
        type: 'Full-time',
        experience: '3-5 years',
        salary: '$90,000 - $120,000',
        postedDate: '2024-01-15',
        deadline: '2024-02-15',
        description: `We are looking for an experienced Frontend Developer to join our growing team. 
          You will be responsible for building user interfaces and implementing modern web applications 
          using React.js and related technologies.`,
        
        responsibilities: [
          'Develop new user-facing features using React.js',
          'Build reusable components and libraries for future use',
          'Optimize components for maximum performance across different devices',
          'Collaborate with backend developers and designers',
          'Participate in code reviews and technical discussions'
        ],
        
        requirements: [
          '3+ years of experience with React.js and modern JavaScript',
          'Strong understanding of HTML5, CSS3, and responsive design',
          'Experience with state management (Redux, Context API)',
          'Knowledge of RESTful APIs and GraphQL',
          'Familiarity with modern build tools (Webpack, Babel)',
          'Excellent problem-solving skills',
          'Good communication and teamwork abilities'
        ],
        
        niceToHave: [
          'Experience with TypeScript',
          'Knowledge of Node.js',
          'Experience with testing frameworks (Jest, React Testing Library)',
          'Open source contributions'
        ],
        
        benefits: [
          'Competitive salary and equity',
          'Health, dental, and vision insurance',
          '401(k) matching',
          'Flexible work hours',
          'Remote work options',
          'Professional development budget',
          'Annual team retreats'
        ],
        
        aboutCompany: `Tech Corp is a leading technology company focused on creating innovative solutions 
          for businesses worldwide. We value creativity, collaboration, and continuous learning. 
          Our team is diverse, passionate, and dedicated to making a difference through technology.`,
        
        hiringProcess: [
          'Initial screening call (30 min)',
          'Technical interview with team (60 min)',
          'Take-home assignment',
          'Final interview with leadership (45 min)'
        ]
      };

      // Mock similar jobs
      const mockSimilarJobs = [
        {
          id: 2,
          title: 'React Developer',
          company: 'Startup Inc',
          location: 'Remote',
          salary: '$80,000 - $100,000',
          type: 'Full-time'
        },
        {
          id: 3,
          title: 'UI Developer',
          company: 'Design Studio',
          location: 'San Francisco, CA',
          salary: '$85,000 - $110,000',
          type: 'Full-time'
        },
        {
          id: 4,
          title: 'Frontend Engineer',
          company: 'Digital Solutions',
          location: 'Austin, TX',
          salary: '$75,000 - $95,000',
          type: 'Contract'
        }
      ];

      setJob(mockJob);
      setSimilarJobs(mockSimilarJobs);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleApply = () => {
    navigate(`/jobseeker/apply/${id}`);
  };

  const handleSaveJob = () => {
    // In real app, save to user's saved jobs
    alert('Job saved to your bookmarks!');
  };

  const handleShareJob = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Job link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading job details...</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container">
        <div className="error-message">
          <h2>Job Not Found</h2>
          <p>The job posting you're looking for doesn't exist or has been removed.</p>
          <button onClick={() => navigate('/jobseeker/dashboard')} className="auth-button">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="job-details-container">
      {/* Header with Job Title and Actions */}
      <div className="job-details-header">
        <div className="job-title-section">
          <h1>{job.title}</h1>
          <div className="job-meta">
            <span className="company-name">{job.company}</span>
            <span className="job-location">📍 {job.location}</span>
            <span className="job-type">⏰ {job.type}</span>
            <span className="job-experience">💼 {job.experience}</span>
          </div>
        </div>
        
        <div className="job-actions">
          <button onClick={handleApply} className="apply-button">
            Apply Now
          </button>
          <button onClick={handleSaveJob} className="save-button">
            ★ Save
          </button>
          <button onClick={handleShareJob} className="share-button">
            ↪ Share
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="job-details-grid">
        {/* Left Column - Main Job Details */}
        <div className="job-main-content">
          {/* Salary and Posted Date */}
          <div className="job-highlights">
            <div className="highlight-item">
              <span className="highlight-label">Salary</span>
              <span className="highlight-value">{job.salary}</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-label">Posted</span>
              <span className="highlight-value">{new Date(job.postedDate).toLocaleDateString()}</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-label">Deadline</span>
              <span className="highlight-value">{new Date(job.deadline).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Job Description */}
          <section className="job-section">
            <h2>Job Description</h2>
            <p>{job.description}</p>
          </section>

          {/* Responsibilities */}
          <section className="job-section">
            <h2>Responsibilities</h2>
            <ul className="job-list">
              {job.responsibilities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Requirements */}
          <section className="job-section">
            <h2>Requirements</h2>
            <ul className="job-list">
              {job.requirements.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Nice to Have */}
          <section className="job-section">
            <h2>Nice to Have</h2>
            <ul className="job-list">
              {job.niceToHave.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Benefits */}
          <section className="job-section">
            <h2>Benefits</h2>
            <ul className="job-list">
              {job.benefits.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </section>

          {/* Hiring Process */}
          <section className="job-section">
            <h2>Hiring Process</h2>
            <ol className="job-list">
              {job.hiringProcess.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </section>
        </div>

        {/* Right Column - Company Info and Similar Jobs */}
        <div className="job-sidebar">
          {/* Company Info Card */}
          <div className="company-card">
            <div className="company-header">
              <span className="company-logo">{job.companyLogo}</span>
              <h3>{job.company}</h3>
            </div>
            <p className="company-description">{job.aboutCompany}</p>
            <button className="view-company-btn">View Company Profile</button>
          </div>

          {/* Similar Jobs */}
          <div className="similar-jobs">
            <h3>Similar Jobs</h3>
            {similarJobs.map(similarJob => (
              <div 
                key={similarJob.id} 
                className="similar-job-item"
                onClick={() => navigate(`/jobseeker/job/${similarJob.id}`)}
              >
                <h4>{similarJob.title}</h4>
                <p className="similar-job-company">{similarJob.company}</p>
                <p className="similar-job-location">{similarJob.location}</p>
                <p className="similar-job-salary">{similarJob.salary}</p>
              </div>
            ))}
          </div>

          {/* Report Job */}
          <div className="report-job">
            <button className="report-btn">⚠️ Report this job</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDetails;