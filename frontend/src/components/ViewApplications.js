import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ViewApplications() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    // Mock data - In real app, fetch from API
    setJob({
      id: jobId,
      title: 'Frontend Developer',
      location: 'New York, NY'
    });

    setApplications([
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        experience: '3 years',
        skills: 'React, JavaScript, CSS',
        education: 'B.Tech Computer Science',
        appliedDate: '2024-01-16',
        coverLetter: 'I am passionate about frontend development...',
        status: 'pending'
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        experience: '5 years',
        skills: 'React, Node.js, TypeScript',
        education: 'M.Tech Computer Science',
        appliedDate: '2024-01-15',
        coverLetter: 'With 5 years of experience...',
        status: 'pending'
      }
    ]);
  }, [jobId]);

  const handleStatusChange = (applicationId, newStatus) => {
    setApplications(applications.map(app => 
      app.id === applicationId ? {...app, status: newStatus} : app
    ));
  };

  if (!job) return <div>Loading...</div>;

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Applications for {job.title}</h1>
          <button onClick={() => navigate('/employer/dashboard')} className="logout-btn">
            Back to Dashboard
          </button>
        </div>
        
        <div className="applications-list">
          {applications.map(app => (
            <div key={app.id} className="application-card">
              <h4>{app.name}</h4>
              <div className="applicant-info">
                <strong>Email:</strong> {app.email}
              </div>
              <div className="applicant-info">
                <strong>Experience:</strong> {app.experience}
              </div>
              <div className="applicant-info">
                <strong>Skills:</strong> {app.skills}
              </div>
              <div className="applicant-info">
                <strong>Education:</strong> {app.education}
              </div>
              <div className="applicant-info">
                <strong>Applied:</strong> {app.appliedDate}
              </div>
              
              <div style={{margin: '1rem 0'}}>
                <strong>Cover Letter:</strong>
                <p style={{color: '#666', marginTop: '0.5rem'}}>{app.coverLetter}</p>
              </div>
              
              <span className={`status ${app.status}`}>
                {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
              </span>
              
              <div className="action-buttons">
                <button 
                  className="action-btn accept"
                  onClick={() => handleStatusChange(app.id, 'accepted')}
                >
                  Accept
                </button>
                <button 
                  className="action-btn reject"
                  onClick={() => handleStatusChange(app.id, 'rejected')}
                >
                  Reject
                </button>
                <button className="action-btn view">
                  Download Resume
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ViewApplications;