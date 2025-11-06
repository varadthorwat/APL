import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import your new components
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import CoursesList from './pages/CoursesList';
import Admin from './pages/Admin';
import FacultyPage from './pages/FacultyPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import ProtectedRoute from './components/ProtectedRoute';

// Import the CSS file
import './App.css';

// ... (imports)

function App() {
  return (
    <div>
      <Navbar />
      
      {/* NO wrapper div here anymore */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<CoursesList />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <Admin />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </div>
  );
}

export default App;