import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function CandidateProfile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    personalInfo: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
      dateOfBirth: '',
      profilePicture: null,
      profilePictureUrl: ''
    },
    professionalInfo: {
      currentTitle: '',
      experience: '',
      currentSalary: '',
      noticePeriod: '',
      preferredLocations: []
    },
    education: [],
    workExperience: [],
    skills: [],
    certifications: [],
    languages: [],
    socialLinks: {
      linkedin: '',
      github: '',
      portfolio: ''
    },
    resume: null,
    resumeUrl: '',
    coverLetter: '',
    aboutMe: ''
  });

  const [activeTab, setActiveTab] = useState('personal');
  const [isEditing, setIsEditing] = useState(false);
  const [tempEducation, setTempEducation] = useState({
    degree: '',
    institution: '',
    year: '',
    grade: ''
  });
  const [tempExperience, setTempExperience] = useState({
    title: '',
    company: '',
    startDate: '',
    endDate: '',
    current: false,
    description: ''
  });
  const [tempSkill, setTempSkill] = useState('');
  const [tempCertification, setTempCertification] = useState({
    name: '',
    issuer: '',
    year: ''
  });
  const [tempLanguage, setTempLanguage] = useState({
    language: '',
    proficiency: 'Beginner'
  });

  useEffect(() => {
    // Load saved profile from localStorage
    const savedProfile = localStorage.getItem('candidateProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setProfile({
      ...profile,
      personalInfo: {
        ...profile.personalInfo,
        [name]: value
      }
    });
  };

  const handleProfessionalInfoChange = (e) => {
    const { name, value } = e.target;
    if (name === 'preferredLocations') {
      setProfile({
        ...profile,
        professionalInfo: {
          ...profile.professionalInfo,
          preferredLocations: value.split(',').map(loc => loc.trim())
        }
      });
    } else {
      setProfile({
        ...profile,
        professionalInfo: {
          ...profile.professionalInfo,
          [name]: value
        }
      });
    }
  };

  const handleProfilePicture = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({
          ...profile,
          personalInfo: {
            ...profile.personalInfo,
            profilePicture: file,
            profilePictureUrl: reader.result
          }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({
          ...profile,
          resume: file,
          resumeUrl: reader.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const addEducation = () => {
    if (tempEducation.degree && tempEducation.institution) {
      setProfile({
        ...profile,
        education: [...profile.education, { ...tempEducation, id: Date.now() }]
      });
      setTempEducation({ degree: '', institution: '', year: '', grade: '' });
    }
  };

  const removeEducation = (id) => {
    setProfile({
      ...profile,
      education: profile.education.filter(edu => edu.id !== id)
    });
  };

  const addWorkExperience = () => {
    if (tempExperience.title && tempExperience.company) {
      setProfile({
        ...profile,
        workExperience: [...profile.workExperience, { ...tempExperience, id: Date.now() }]
      });
      setTempExperience({ title: '', company: '', startDate: '', endDate: '', current: false, description: '' });
    }
  };

  const removeWorkExperience = (id) => {
    setProfile({
      ...profile,
      workExperience: profile.workExperience.filter(exp => exp.id !== id)
    });
  };

  const addSkill = () => {
    if (tempSkill && !profile.skills.includes(tempSkill)) {
      setProfile({
        ...profile,
        skills: [...profile.skills, tempSkill]
      });
      setTempSkill('');
    }
  };

  const removeSkill = (skill) => {
    setProfile({
      ...profile,
      skills: profile.skills.filter(s => s !== skill)
    });
  };

  const addCertification = () => {
    if (tempCertification.name && tempCertification.issuer) {
      setProfile({
        ...profile,
        certifications: [...profile.certifications, { ...tempCertification, id: Date.now() }]
      });
      setTempCertification({ name: '', issuer: '', year: '' });
    }
  };

  const removeCertification = (id) => {
    setProfile({
      ...profile,
      certifications: profile.certifications.filter(cert => cert.id !== id)
    });
  };

  const addLanguage = () => {
    if (tempLanguage.language) {
      setProfile({
        ...profile,
        languages: [...profile.languages, { ...tempLanguage, id: Date.now() }]
      });
      setTempLanguage({ language: '', proficiency: 'Beginner' });
    }
  };

  const removeLanguage = (id) => {
    setProfile({
      ...profile,
      languages: profile.languages.filter(lang => lang.id !== id)
    });
  };

  const handleSocialLinksChange = (e) => {
    const { name, value } = e.target;
    setProfile({
      ...profile,
      socialLinks: {
        ...profile.socialLinks,
        [name]: value
      }
    });
  };

  const saveProfile = () => {
    // Save to localStorage
    localStorage.setItem('candidateProfile', JSON.stringify(profile));
    
    // In real app, send to backend
    console.log('Profile saved:', profile);
    alert('Profile saved successfully!');
    setIsEditing(false);
  };

  const downloadResume = () => {
    if (profile.resumeUrl) {
      const link = document.createElement('a');
      link.href = profile.resumeUrl;
      link.download = `${profile.personalInfo.fullName}_Resume.pdf`;
      link.click();
    } else {
      alert('No resume uploaded yet!');
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>My Profile</h1>
        <div className="profile-actions">
          <button onClick={() => setIsEditing(!isEditing)} className="edit-profile-btn">
            {isEditing ? 'Cancel' : 'Edit Profile'}
          </button>
          {isEditing && (
            <button onClick={saveProfile} className="save-profile-btn">
              Save Changes
            </button>
          )}
        </div>
      </div>

      <div className="profile-tabs">
        <button className={`tab ${activeTab === 'personal' ? 'active' : ''}`}
          onClick={() => setActiveTab('personal')}>
          Personal Info
        </button>
        <button className={`tab ${activeTab === 'professional' ? 'active' : ''}`}
          onClick={() => setActiveTab('professional')}>
          Professional
        </button>
        <button className={`tab ${activeTab === 'education' ? 'active' : ''}`}
          onClick={() => setActiveTab('education')}>
          Education
        </button>
        <button className={`tab ${activeTab === 'experience' ? 'active' : ''}`}
          onClick={() => setActiveTab('experience')}>
          Experience
        </button>
        <button className={`tab ${activeTab === 'skills' ? 'active' : ''}`}
          onClick={() => setActiveTab('skills')}>
          Skills & Certifications
        </button>
        <button className={`tab ${activeTab === 'resume' ? 'active' : ''}`}
          onClick={() => setActiveTab('resume')}>
          Resume & CV
        </button>
      </div>

      <div className="profile-content">
        {/* Personal Information Tab */}
        {activeTab === 'personal' && (
          <div className="profile-section">
            <h2>Personal Information</h2>
            
            <div className="profile-picture-section">
              <div className="profile-picture-preview">
                {profile.personalInfo.profilePictureUrl ? (
                  <img src={profile.personalInfo.profilePictureUrl} alt="Profile" />
                ) : (
                  <div className="profile-placeholder">
                    {profile.personalInfo.fullName ? 
                      profile.personalInfo.fullName.charAt(0).toUpperCase() : '?'}
                  </div>
                )}
              </div>
              {isEditing && (
                <div className="profile-picture-upload">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePicture}
                    id="profile-picture"
                  />
                  <label htmlFor="profile-picture" className="upload-btn">
                    Upload Photo
                  </label>
                </div>
              )}
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  value={profile.personalInfo.fullName}
                  onChange={handlePersonalInfoChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={profile.personalInfo.email}
                  onChange={handlePersonalInfoChange}
                  disabled={!isEditing}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.personalInfo.phone}
                  onChange={handlePersonalInfoChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  value={profile.personalInfo.location}
                  onChange={handlePersonalInfoChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="form-group">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={profile.personalInfo.dateOfBirth}
                  onChange={handlePersonalInfoChange}
                  disabled={!isEditing}
                />
              </div>
            </div>

            <div className="form-group">
              <label>About Me</label>
              <textarea
                name="aboutMe"
                value={profile.aboutMe}
                onChange={(e) => setProfile({ ...profile, aboutMe: e.target.value })}
                disabled={!isEditing}
                rows="4"
                placeholder="Tell us about yourself, your career goals, and what you're passionate about..."
              />
            </div>

            <div className="social-links-section">
              <h3>Social Links</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label>LinkedIn</label>
                  <input
                    type="url"
                    name="linkedin"
                    value={profile.socialLinks.linkedin}
                    onChange={handleSocialLinksChange}
                    disabled={!isEditing}
                    placeholder="https://linkedin.com/in/username"
                  />
                </div>

                <div className="form-group">
                  <label>GitHub</label>
                  <input
                    type="url"
                    name="github"
                    value={profile.socialLinks.github}
                    onChange={handleSocialLinksChange}
                    disabled={!isEditing}
                    placeholder="https://github.com/username"
                  />
                </div>

                <div className="form-group">
                  <label>Portfolio</label>
                  <input
                    type="url"
                    name="portfolio"
                    value={profile.socialLinks.portfolio}
                    onChange={handleSocialLinksChange}
                    disabled={!isEditing}
                    placeholder="https://yourportfolio.com"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Professional Information Tab */}
        {activeTab === 'professional' && (
          <div className="profile-section">
            <h2>Professional Information</h2>
            
            <div className="form-grid">
              <div className="form-group">
                <label>Current Job Title</label>
                <input
                  type="text"
                  name="currentTitle"
                  value={profile.professionalInfo.currentTitle}
                  onChange={handleProfessionalInfoChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="form-group">
                <label>Total Experience (years)</label>
                <input
                  type="number"
                  name="experience"
                  value={profile.professionalInfo.experience}
                  onChange={handleProfessionalInfoChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="form-group">
                <label>Current Salary (per annum)</label>
                <input
                  type="text"
                  name="currentSalary"
                  value={profile.professionalInfo.currentSalary}
                  onChange={handleProfessionalInfoChange}
                  disabled={!isEditing}
                  placeholder="e.g., $80,000"
                />
              </div>

              <div className="form-group">
                <label>Notice Period</label>
                <select
                  name="noticePeriod"
                  value={profile.professionalInfo.noticePeriod}
                  onChange={handleProfessionalInfoChange}
                  disabled={!isEditing}
                >
                  <option value="">Select notice period</option>
                  <option value="Immediate">Immediate</option>
                  <option value="15 days">15 days</option>
                  <option value="30 days">30 days</option>
                  <option value="45 days">45 days</option>
                  <option value="60 days">60 days</option>
                </select>
              </div>

              <div className="form-group full-width">
                <label>Preferred Locations (comma separated)</label>
                <input
                  type="text"
                  name="preferredLocations"
                  value={profile.professionalInfo.preferredLocations.join(', ')}
                  onChange={handleProfessionalInfoChange}
                  disabled={!isEditing}
                  placeholder="e.g., New York, San Francisco, Remote"
                />
              </div>
            </div>
          </div>
        )}

        {/* Education Tab */}
        {activeTab === 'education' && (
          <div className="profile-section">
            <h2>Education</h2>
            
            {isEditing && (
              <div className="add-item-form">
                <h3>Add Education</h3>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Degree"
                    value={tempEducation.degree}
                    onChange={(e) => setTempEducation({ ...tempEducation, degree: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Institution"
                    value={tempEducation.institution}
                    onChange={(e) => setTempEducation({ ...tempEducation, institution: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Year"
                    value={tempEducation.year}
                    onChange={(e) => setTempEducation({ ...tempEducation, year: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Grade/CGPA"
                    value={tempEducation.grade}
                    onChange={(e) => setTempEducation({ ...tempEducation, grade: e.target.value })}
                  />
                </div>
                <button onClick={addEducation} className="add-btn">Add Education</button>
              </div>
            )}

            <div className="items-list">
              {profile.education.map(edu => (
                <div key={edu.id} className="item-card">
                  <div className="item-header">
                    <h4>{edu.degree}</h4>
                    {isEditing && (
                      <button onClick={() => removeEducation(edu.id)} className="remove-btn">×</button>
                    )}
                  </div>
                  <p><strong>{edu.institution}</strong></p>
                  <p>Year: {edu.year} | Grade: {edu.grade}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <div className="profile-section">
            <h2>Work Experience</h2>
            
            {isEditing && (
              <div className="add-item-form">
                <h3>Add Work Experience</h3>
                <div className="form-grid">
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={tempExperience.title}
                    onChange={(e) => setTempExperience({ ...tempExperience, title: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    value={tempExperience.company}
                    onChange={(e) => setTempExperience({ ...tempExperience, company: e.target.value })}
                  />
                  <input
                    type="date"
                    placeholder="Start Date"
                    value={tempExperience.startDate}
                    onChange={(e) => setTempExperience({ ...tempExperience, startDate: e.target.value })}
                  />
                  <input
                    type="date"
                    placeholder="End Date"
                    value={tempExperience.endDate}
                    onChange={(e) => setTempExperience({ ...tempExperience, endDate: e.target.value })}
                    disabled={tempExperience.current}
                  />
                  <label>
                    <input
                      type="checkbox"
                      checked={tempExperience.current}
                      onChange={(e) => setTempExperience({ ...tempExperience, current: e.target.checked })}
                    />
                    Currently working here
                  </label>
                  <textarea
                    placeholder="Job Description"
                    value={tempExperience.description}
                    onChange={(e) => setTempExperience({ ...tempExperience, description: e.target.value })}
                    rows="3"
                  />
                </div>
                <button onClick={addWorkExperience} className="add-btn">Add Experience</button>
              </div>
            )}

            <div className="items-list">
              {profile.workExperience.map(exp => (
                <div key={exp.id} className="item-card">
                  <div className="item-header">
                    <h4>{exp.title}</h4>
                    {isEditing && (
                      <button onClick={() => removeWorkExperience(exp.id)} className="remove-btn">×</button>
                    )}
                  </div>
                  <p><strong>{exp.company}</strong></p>
                  <p>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                  <p>{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills & Certifications Tab */}
        {activeTab === 'skills' && (
          <div className="profile-section">
            <div className="skills-section">
              <h2>Skills</h2>
              
              {isEditing && (
                <div className="add-skill-form">
                  <input
                    type="text"
                    placeholder="Add a skill"
                    value={tempSkill}
                    onChange={(e) => setTempSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  />
                  <button onClick={addSkill} className="add-btn">Add Skill</button>
                </div>
              )}
              
              <div className="skills-tags">
                {profile.skills.map(skill => (
                  <div key={skill} className="skill-tag">
                    {skill}
                    {isEditing && (
                      <span onClick={() => removeSkill(skill)} className="remove-skill">×</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="certifications-section">
              <h2>Certifications</h2>
              
              {isEditing && (
                <div className="add-item-form">
                  <div className="form-grid">
                    <input
                      type="text"
                      placeholder="Certification Name"
                      value={tempCertification.name}
                      onChange={(e) => setTempCertification({ ...tempCertification, name: e.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="Issuing Organization"
                      value={tempCertification.issuer}
                      onChange={(e) => setTempCertification({ ...tempCertification, issuer: e.target.value })}
                    />
                    <input
                      type="text"
                      placeholder="Year"
                      value={tempCertification.year}
                      onChange={(e) => setTempCertification({ ...tempCertification, year: e.target.value })}
                    />
                  </div>
                  <button onClick={addCertification} className="add-btn">Add Certification</button>
                </div>
              )}
              
              <div className="items-list">
                {profile.certifications.map(cert => (
                  <div key={cert.id} className="item-card">
                    <div className="item-header">
                      <h4>{cert.name}</h4>
                      {isEditing && (
                        <button onClick={() => removeCertification(cert.id)} className="remove-btn">×</button>
                      )}
                    </div>
                    <p>{cert.issuer} - {cert.year}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="languages-section">
              <h2>Languages</h2>
              
              {isEditing && (
                <div className="add-item-form">
                  <select
                    value={tempLanguage.language}
                    onChange={(e) => setTempLanguage({ ...tempLanguage, language: e.target.value })}
                  >
                    <option value="">Select Language</option>
                    <option value="English">English</option>
                    <option value="Spanish">Spanish</option>
                    <option value="French">French</option>
                    <option value="German">German</option>
                    <option value="Chinese">Chinese</option>
                    <option value="Japanese">Japanese</option>
                    <option value="Hindi">Hindi</option>
                  </select>
                  <select
                    value={tempLanguage.proficiency}
                    onChange={(e) => setTempLanguage({ ...tempLanguage, proficiency: e.target.value })}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Native">Native</option>
                  </select>
                  <button onClick={addLanguage} className="add-btn">Add Language</button>
                </div>
              )}
              
              <div className="items-list">
                {profile.languages.map(lang => (
                  <div key={lang.id} className="item-card">
                    <div className="item-header">
                      <h4>{lang.language}</h4>
                      {isEditing && (
                        <button onClick={() => removeLanguage(lang.id)} className="remove-btn">×</button>
                      )}
                    </div>
                    <p>Proficiency: {lang.proficiency}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Resume Tab */}
        {activeTab === 'resume' && (
          <div className="profile-section">
            <h2>Resume & CV</h2>
            
            <div className="resume-section">
              {profile.resumeUrl ? (
                <div className="resume-preview">
                  <h3>Current Resume</h3>
                  <div className="resume-file">
                    <span className="file-icon">📄</span>
                    <p>{profile.resume.name || 'Resume uploaded'}</p>
                    <button onClick={downloadResume} className="download-resume-btn">
                      Download
                    </button>
                  </div>
                </div>
              ) : (
                <p>No resume uploaded yet</p>
              )}
              
              {isEditing && (
                <div className="resume-upload">
                  <h3>Upload New Resume</h3>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeUpload}
                    id="resume-upload"
                  />
                  <label htmlFor="resume-upload" className="upload-resume-btn">
                    Choose File
                  </label>
                  <p className="upload-hint">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
                </div>
              )}
            </div>
            
            <div className="cover-letter-section">
              <h3>Cover Letter Template</h3>
              <textarea
                value={profile.coverLetter}
                onChange={(e) => setProfile({ ...profile, coverLetter: e.target.value })}
                disabled={!isEditing}
                rows="8"
                placeholder="Write a cover letter template that can be customized for job applications..."
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CandidateProfile;