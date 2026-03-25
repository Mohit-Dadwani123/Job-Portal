import React from 'react';
import { useNavigate } from 'react-router-dom';

function RoleSelection({ setUserRole }) {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    setUserRole(role);
    navigate('/signin');
  };

  return (
    <div className="role-selection">
      <h1>Welcome to JobPortal</h1>
      <div className="role-cards">
        <div className="role-card">
          <div className="role-icon">👨‍💼</div>
          <h2>Job Seeker</h2>
          <p>Find your dream job and apply to thousands of positions</p>
          <button onClick={() => handleRoleSelect('jobseeker')}>
            Continue as Job Seeker
          </button>
        </div>
        
        <div className="role-card">
          <div className="role-icon">🏢</div>
          <h2>Employer</h2>
          <p>Post jobs and find the best talent for your company</p>
          <button onClick={() => handleRoleSelect('employer')}>
            Continue as Employer
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleSelection;