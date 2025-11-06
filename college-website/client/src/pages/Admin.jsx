import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CourseManager from '../components/CourseManager'; // <-- IMPORT
import FacultyManager from '../components/FacultyManager'; // <-- IMPORT
import '../App.css';

function Admin() {
  const navigate = useNavigate();

  // This new state will track what we want to see: 'courses' or 'faculty'
  const [view, setView] = useState('courses'); 

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  // Simple inline style for the navigation buttons
  const navButtonStyle = {
    margin: '0.5rem',
    padding: '0.8rem 1.2rem',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
  };

  return (
    <div>
      <button onClick={handleLogout} className="btn-logout">
        Logout
      </button>

      <h2>Admin Dashboard</h2>
      <p>Welcome to the DYPCET admin panel.</p>

      {/* --- NEW: Navigation Buttons --- */}
      <div>
        <button 
          onClick={() => setView('courses')} 
          style={{...navButtonStyle, backgroundColor: view === 'courses' ? '#1a237e' : '#aaa', color: 'white'}}
        >
          Manage Courses
        </button>
        <button 
          onClick={() => setView('faculty')} 
          style={{...navButtonStyle, backgroundColor: view === 'faculty' ? '#1a237e' : '#aaa', color: 'white'}}
        >
          Manage Faculty
        </button>
      </div>

      <hr />

      {/* --- NEW: Conditional Rendering --- */}
      {/* We will show one component or the other based on our 'view' state */}

      {view === 'courses' && (
        <CourseManager />
      )}

      {view === 'faculty' && (
        <FacultyManager />
      )}

    </div>
  );
}

export default Admin;