import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CandidateProfile from 'frontend/components/CandidateProfile';
import Chat from 'frontend/components/Chat';
import VideoCall from 'frontend/components/VideoCall';
import './App.css';

// Components
import RoleSelection from './components/RoleSelection';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import JobSeekerDashboard from './components/JobSeekerDashboard';
import EmployerDashboard from './components/EmployerDashboard';
import JobDetails from './components/JobDetails';
import ApplyJob from './components/ApplyJob';
import PostJob from './components/PostJob';
import ViewApplications from './components/ViewApplications';

function App() {
  const [userRole, setUserRole] = React.useState(null);
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={
            <RoleSelection setUserRole={setUserRole} />
          } />
          
          <Route path="/signin" element={
            <SignIn 
              userRole={userRole} 
              setIsAuthenticated={setIsAuthenticated}
            />
          } />
          
          <Route path="/signup" element={
            <SignUp 
              userRole={userRole} 
            />
          } />
          
          {/* Job Seeker Routes */}
          <Route path="/jobseeker/dashboard" element={
            isAuthenticated && userRole === 'jobseeker' ? 
            <JobSeekerDashboard /> : <Navigate to="/" />
          } />
          
          <Route path="/jobseeker/job/:id" element={
            isAuthenticated && userRole === 'jobseeker' ? 
            <JobDetails /> : <Navigate to="/" />
          } />
          
          <Route path="/jobseeker/apply/:jobId" element={
            isAuthenticated && userRole === 'jobseeker' ? 
            <ApplyJob /> : <Navigate to="/" />
          } />
          
          {/* Employer Routes */}
          <Route path="/employer/dashboard" element={
            isAuthenticated && userRole === 'employer' ? 
            <EmployerDashboard /> : <Navigate to="/" />
          } />
          
          <Route path="/employer/post-job" element={
            isAuthenticated && userRole === 'employer' ? 
            <PostJob /> : <Navigate to="/" />
          } />
          
          <Route path="/employer/applications/:jobId" element={
            isAuthenticated && userRole === 'employer' ? 
            <ViewApplications /> : <Navigate to="/" />
          } />

          <Route path="/candidate/profile" element={
        isAuthenticated && userRole === 'jobseeker' ? 
        <CandidateProfile /> : <Navigate to="/" />
        } />
        <Route path="/chat/:userId" element={
  isAuthenticated ? <Chat /> : <Navigate to="/" />
} />

      <Route path="/video-call/:userId" element={
        isAuthenticated ? <VideoCall /> : <Navigate to="/" />
} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;