import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PostJob() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    type: 'full-time',
    salary: '',
    description: '',
    requirements: '',
    benefits: '',
    deadline: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Get employer profile
    const employerProfile = JSON.parse(localStorage.getItem('employerProfile'));
    
    const newJob = {
      id: Date.now(),
      ...formData,
      employerId: employerProfile?.id || 1,
      company: employerProfile?.companyName || 'Company Name',
      postedDate: new Date().toISOString(),
      status: 'active'
    };
    
    // Save to localStorage
    const existingJobs = JSON.parse(localStorage.getItem('jobs')) || [];
    const updatedJobs = [...existingJobs, newJob];
    localStorage.setItem('jobs', JSON.stringify(updatedJobs));
    
    console.log('Job posted:', newJob);
    alert('Job posted successfully!');
    navigate('/employer/dashboard');
  };

  return (
    <div className="container">
      <div className="auth-form" style={{maxWidth: '600px'}}>
        <h2>Post a New Job</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Job Title *</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Job Type *</label>
            <select name="type" value={formData.type} onChange={handleChange} required>
              <option value="full-time">Full Time</option>
              <option value="part-time">Part Time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
              <option value="remote">Remote</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Salary Range *</label>
            <input
              type="text"
              name="salary"
              value={formData.salary}
              onChange={handleChange}
              placeholder="e.g., $50,000 - $70,000"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Job Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Requirements *</label>
            <textarea
              name="requirements"
              value={formData.requirements}
              onChange={handleChange}
              rows="3"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Benefits</label>
            <textarea
              name="benefits"
              value={formData.benefits}
              onChange={handleChange}
              rows="3"
            />
          </div>
          
          <div className="form-group">
            <label>Application Deadline *</label>
            <input
              type="date"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
            />
          </div>
          
          <button type="submit" className="auth-button">
            Post Job
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;