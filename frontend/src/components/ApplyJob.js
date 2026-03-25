import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ApplyJob() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    coverLetter: '',
    expectedSalary: '',
    startDate: '',
    additionalInfo: ''
  });

  useEffect(() => {
    // Load candidate profile
    const savedProfile = localStorage.getItem('candidateProfile');
    if (savedProfile) {
      const parsedProfile = JSON.parse(savedProfile);
      setProfile(parsedProfile);
      
      // Pre-fill expected salary from profile if available
      if (parsedProfile.professionalInfo.currentSalary) {
        setFormData(prev => ({
          ...prev,
          expectedSalary: parsedProfile.professionalInfo.currentSalary
        }));
      }
    }
    
    // Load job details
    const allJobs = JSON.parse(localStorage.getItem('jobs')) || [];
    const foundJob = allJobs.find(j => j.id === parseInt(jobId));
    setJob(foundJob);
  }, [jobId]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!profile) {
      alert('Please complete your profile before applying!');
      navigate('/candidate/profile');
      return;
    }
    
    // Create application object
    const application = {
      id: Date.now(),
      jobId: parseInt(jobId),
      jobTitle: job.title,
      company: job.company,
      candidateId: profile.id || Date.now(),
      candidateName: profile.personalInfo.fullName,
      candidateEmail: profile.personalInfo.email,
      candidatePhone: profile.personalInfo.phone,
      experience: profile.professionalInfo.experience,
      skills: profile.skills,
      education: profile.education,
      currentTitle: profile.professionalInfo.currentTitle,
      coverLetter: formData.coverLetter || profile.coverLetter,
      expectedSalary: formData.expectedSalary,
      startDate: formData.startDate,
      additionalInfo: formData.additionalInfo,
      appliedDate: new Date().toISOString(),
      status: 'pending'
    };
    
    // Save to localStorage
    const existingApplications = JSON.parse(localStorage.getItem('applications')) || [];
    const updatedApplications = [...existingApplications, application];
    localStorage.setItem('applications', JSON.stringify(updatedApplications));
    
    console.log('Application submitted:', application);
    alert('Application submitted successfully!');
    navigate('/jobseeker/dashboard');
  };

  if (!job) return <div className="loading">Loading job details...</div>;

  return (
    <div className="container">
      <div className="auth-form" style={{maxWidth: '600px'}}>
        <h2>Apply for {job.title}</h2>
        <p style={{marginBottom: '1.5rem', color: '#666'}}>
          at {job.company} - {job.location}
        </p>
        
        {profile && (
          <div className="application-profile-summary">
            <h3>Your Profile Summary</h3>
            <p><strong>Name:</strong> {profile.personalInfo.fullName}</p>
            <p><strong>Email:</strong> {profile.personalInfo.email}</p>
            <p><strong>Experience:</strong> {profile.professionalInfo.experience} years</p>
            <p><strong>Skills:</strong> {profile.skills.join(', ')}</p>
            <button 
              onClick={() => navigate('/candidate/profile')}
              className="edit-profile-link"
            >
              Edit Profile
            </button>
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Cover Letter</label>
            <textarea
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleChange}
              rows="6"
              placeholder="Explain why you're a good fit for this position..."
              required
            />
          </div>
          
          <div className="form-group">
            <label>Expected Salary</label>
            <input
              type="text"
              name="expectedSalary"
              value={formData.expectedSalary}
              onChange={handleChange}
              placeholder="e.g., $70,000"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Earliest Start Date</label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Additional Information (Optional)</label>
            <textarea
              name="additionalInfo"
              value={formData.additionalInfo}
              onChange={handleChange}
              rows="3"
              placeholder="Any other relevant information..."
            />
          </div>
          
          <button type="submit" className="auth-button">
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}

export default ApplyJob;