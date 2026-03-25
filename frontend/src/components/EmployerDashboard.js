import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function EmployerDashboard() {
  const navigate = useNavigate();
  const [postedJobs, setPostedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [activeTab, setActiveTab] = useState('jobs');
  const [selectedJob, setSelectedJob] = useState(null);
  const [employerProfile, setEmployerProfile] = useState(null);

  useEffect(() => {
    // Load employer profile
    const savedEmployer = localStorage.getItem('employerProfile');
    if (savedEmployer) {
      setEmployerProfile(JSON.parse(savedEmployer));
    }

    // Load posted jobs
    const allJobs = JSON.parse(localStorage.getItem('jobs')) || [];
    const employerJobs = allJobs.filter(job => job.employerId === savedEmployer?.id);
    setPostedJobs(employerJobs);
    
    // Load applications for employer's jobs
    const allApplications = JSON.parse(localStorage.getItem('applications')) || [];
    const employerApplications = allApplications.filter(app => 
      employerJobs.some(job => job.id === app.jobId)
    );
    setApplications(employerApplications);
  }, [employerProfile?.id]);

  const handlePostJob = () => {
    navigate('/employer/post-job');
  };

  const handleViewApplications = (jobId) => {
    setSelectedJob(jobId);
    setActiveTab('applications');
  };

  const handleApplicationStatus = (applicationId, newStatus) => {
    const updatedApplications = applications.map(app => 
      app.id === applicationId ? { ...app, status: newStatus } : app
    );
    setApplications(updatedApplications);
    
    // Save to localStorage
    const allApplications = JSON.parse(localStorage.getItem('applications')) || [];
    const updatedAllApplications = allApplications.map(app => 
      app.id === applicationId ? { ...app, status: newStatus } : app
    );
    localStorage.setItem('applications', JSON.stringify(updatedAllApplications));
  };

  const handleViewCandidateProfile = (candidateEmail) => {
    // Get candidate profile from localStorage
    const allCandidates = JSON.parse(localStorage.getItem('candidateProfiles')) || [];
    const candidate = allCandidates.find(c => c.personalInfo.email === candidateEmail);
    
    if (candidate) {
      // Show candidate details in modal or navigate to view
      alert(`
        Candidate: ${candidate.personalInfo.fullName}
        Email: ${candidate.personalInfo.email}
        Experience: ${candidate.professionalInfo.experience} years
        Skills: ${candidate.skills.join(', ')}
        Current Title: ${candidate.professionalInfo.currentTitle}
      `);
    } else {
      alert('Candidate profile not found');
    }
  };

  const handleLogout = () => {
    navigate('/');
  };

  const filteredApplications = selectedJob 
    ? applications.filter(app => app.jobId === selectedJob)
    : applications;

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Employer Dashboard</h1>
          <div className="header-actions">
            {employerProfile && (
              <div className="employer-info">
                <span>{employerProfile.companyName}</span>
              </div>
            )}
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </div>
        </div>
        
        <div className="dashboard-actions">
          <button onClick={handlePostJob} className="auth-button">
            + Post New Job
          </button>
        </div>
        
        <div className="dashboard-tabs">
          <button 
            className={`tab-btn ${activeTab === 'jobs' ? 'active' : ''}`}
            onClick={() => setActiveTab('jobs')}
          >
            Posted Jobs ({postedJobs.length})
          </button>
          <button 
            className={`tab-btn ${activeTab === 'applications' ? 'active' : ''}`}
            onClick={() => setActiveTab('applications')}
          >
            Applications ({applications.length})
          </button>
        </div>
        
        {activeTab === 'jobs' && (
          <div className="job-grid">
            {postedJobs.length > 0 ? (
              postedJobs.map(job => (
                <div key={job.id} className="job-card">
                  <h3>{job.title}</h3>
                  <div className="location">{job.location}</div>
                  <div className="salary">{job.salary}</div>
                  <div className="applicant-info">📅 Posted: {new Date(job.postedDate).toLocaleDateString()}</div>
                  <div className="applicant-info">⏰ {job.type}</div>
                  <div className="applicant-info">📊 Applications: {applications.filter(a => a.jobId === job.id).length}</div>
                  <button 
                    onClick={() => handleViewApplications(job.id)}
                    className="apply-btn"
                    style={{marginTop: '1rem'}}
                  >
                    View Applications ({applications.filter(a => a.jobId === job.id).length})
                  </button>
                </div>
              ))
            ) : (
              <div className="no-jobs">
                <p>You haven't posted any jobs yet.</p>
                <button onClick={handlePostJob} className="post-job-btn">
                  Post Your First Job
                </button>
              </div>
            )}
          </div>
        )}
        
        {activeTab === 'applications' && (
          <div className="applications-list">
            {filteredApplications.length > 0 ? (
              filteredApplications.map(app => (
                <div key={app.id} className="application-card">
                  <h4>{app.jobTitle}</h4>
                  <div className="applicant-info">
                    <strong>Candidate:</strong> {app.candidateName}
                  </div>
                  <div className="applicant-info">
                    <strong>Email:</strong> {app.candidateEmail}
                  </div>
                  <div className="applicant-info">
                    <strong>Experience:</strong> {app.experience} years
                  </div>
                  <div className="applicant-info">
                    <strong>Skills:</strong> {app.skills?.join(', ')}
                  </div>
                  <div className="applicant-info">
                    <strong>Expected Salary:</strong> {app.expectedSalary}
                  </div>
                  <div className="applicant-info">
                    <strong>Available to Start:</strong> {app.startDate}
                  </div>
                  <div className="application-details">
                    <details>
                      <summary>View Cover Letter</summary>
                      <p style={{marginTop: '0.5rem'}}>{app.coverLetter}</p>
                    </details>
                  </div>
                  
                  <div className="applicant-info">
                    <strong>Applied:</strong> {new Date(app.appliedDate).toLocaleDateString()}
                  </div>
                  
                  <span className={`status ${app.status}`}>
                    {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                  </span>
                  
                  <div className="action-buttons">
                    <button 
                      className="action-btn view"
                      onClick={() => handleViewCandidateProfile(app.candidateEmail)}
                    >
                      View Full Profile
                    </button>
                    {app.status === 'pending' && (
                      <>
                        <button 
                          className="action-btn accept"
                          onClick={() => handleApplicationStatus(app.id, 'accepted')}
                        >
                          Accept
                        </button>
                        <button 
                          className="action-btn reject"
                          onClick={() => handleApplicationStatus(app.id, 'rejected')}
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {app.status === 'accepted' && (
                      <div className="contact-info">
                        <button className="contact-btn">
                          📧 Contact Candidate
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="no-applications">
                <p>No applications received yet.</p>
                {selectedJob && (
                  <button onClick={() => setActiveTab('jobs')} className="browse-jobs-btn">
                    Back to Jobs
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployerDashboard;