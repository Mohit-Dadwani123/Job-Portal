import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function JobSeekerDashboard() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState('jobs');
  const [profile, setProfile] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [jobTypeFilter, setJobTypeFilter] = useState('');

  useEffect(() => {
    // Load saved profile
    const savedProfile = localStorage.getItem('candidateProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    // Load jobs from localStorage (posted by employers)
    const allJobs = JSON.parse(localStorage.getItem('jobs')) || [];
    
    // Load applications
    const savedApplications = JSON.parse(localStorage.getItem('applications')) || [];
    const userApplications = savedApplications.filter(app => app.candidateEmail === profile?.personalInfo?.email);
    setApplications(userApplications);
    
    setJobs(allJobs);
  }, [profile?.personalInfo?.email]);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = !jobTypeFilter || job.type === jobTypeFilter;
    return matchesSearch && matchesLocation && matchesType;
  });

  const handleApply = (jobId) => {
    if (!profile) {
      alert('Please complete your profile before applying!');
      navigate('/candidate/profile');
      return;
    }
    navigate(`/jobseeker/apply/${jobId}`);
  };

  const handleLogout = () => {
    navigate('/');
  };

  const goToProfile = () => {
    navigate('/candidate/profile');
  };

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Job Seeker Dashboard</h1>
          <div className="header-actions">
            <button onClick={goToProfile} className="profile-btn">
              {profile?.personalInfo?.profilePictureUrl ? (
                <img src={profile.personalInfo.profilePictureUrl} alt="Profile" className="profile-thumb" />
              ) : (
                '👤 My Profile'
              )}
            </button>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
        
        {profile && (
          <div className="profile-summary">
            <h3>Welcome back, {profile.personalInfo.fullName}!</h3>
            {profile.professionalInfo.currentTitle && (
              <p>{profile.professionalInfo.currentTitle}</p>
            )}
          </div>
        )}
        
        <div className="search-filters">
          <input
            type="text"
            placeholder="Search jobs by title or company..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
            <option value="">All Locations</option>
            <option value="New York">New York</option>
            <option value="San Francisco">San Francisco</option>
            <option value="Remote">Remote</option>
          </select>
          <select value={jobTypeFilter} onChange={(e) => setJobTypeFilter(e.target.value)}>
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
          </select>
        </div>
        
        <div className="dashboard-tabs">
          <button 
            className={`tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            Available Jobs ({filteredJobs.length})
          </button>
          <button 
            className={`tab-btn ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            My Applications ({applications.length})
          </button>
        </div>
        
        {activeTab === 'jobs' && (
          <div className="job-grid">
            {filteredJobs.length > 0 ? (
              filteredJobs.map(job => (
                <div key={job.id} className="job-card">
                  <h3>{job.title}</h3>
                  <div className="company">{job.company}</div>
                  <div className="location">{job.location}</div>
                  <div className="salary">{job.salary}</div>
                  <p className="description">{job.description.substring(0, 100)}...</p>
                  <div className="job-meta-info">
                    <span>📅 Posted: {new Date(job.postedDate).toLocaleDateString()}</span>
                    <span>⏰ {job.type}</span>
                  </div>
                  <button 
                    onClick={() => handleApply(job.id)}
                    className="apply-btn"
                  >
                    Apply Now
                  </button>
                </div>
              ))
            ) : (
              <div className="no-jobs">
                <p>No jobs available at the moment. Check back later!</p>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'applications' && (
          <div className="applications-list">
            {applications.length > 0 ? (
              applications.map(app => (
                <div key={app.id} className="application-card">
                  <h4>{app.jobTitle}</h4>
                  <div className="applicant-info">{app.company}</div>
                  <div className="applicant-info">Applied: {new Date(app.appliedDate).toLocaleDateString()}</div>
                  <div className="applicant-info">Expected Salary: {app.expectedSalary}</div>
                  <div className="application-details">
                    <details>
                      <summary>View Cover Letter</summary>
                      <p>{app.coverLetter}</p>
                    </details>
                  </div>
                  <span className={`status ${app.status}`}>
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </span>
                  {app.status === 'accepted' && (
                    <div className="success-message">
                      🎉 Congratulations! The recruiter has accepted your application.
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="no-applications">
                <p>You haven't applied to any jobs yet.</p>
                <button onClick={() => setActiveTab('jobs')} className="browse-jobs-btn">
                  Browse Jobs
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default JobSeekerDashboard;