import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function Home() {
  return (
    <>
      {/* --- HERO SECTION --- */}
      <div className="hero-section">
        <h1>D.Y. Patil College of Engineering & Technology, Kolhapur</h1>
        <p className="hero-tagline">
          One of the Top Engineering Colleges for academic excellence and innovation.
        </p>
        <p className="hero-description">
          Welcome to DYPCET, a premier institution in Kasaba Bawada, Kolhapur.
          Explore our world-class departments, experienced faculty, and cutting-edge courses.
        </p>
        <Link to="/courses" className="cta-button">
          Explore Our Courses
        </Link>
      </div>

      {/* --- "WELCOME" SECTION --- */}
      <div className="App-content">
        <h2>Welcome to DYPCET</h2>
        <p>
          D.Y. Patil College of Engineering and Technology (DYPCET) is a leading technical institution in Kolhapur, Maharashtra. Since our inception, we have been committed to providing an enriching learning environment that fosters innovation, critical thinking, and a drive for excellence. Our state-of-the-art campus and experienced faculty provide students with the tools they need to succeed in the modern world.
        </p>
        <Link to="/about" className="cta-button" style={{backgroundColor: '#1e88e5', boxShadow: 'none'}}>
          Learn More About Us
        </Link>
      </div>

      {/* --- "DEPARTMENTS" SECTION --- */}
      <div className="App-content" style={{textAlign: 'center'}}>
        <h2>Explore Our Departments</h2>
        <p>Our college offers a wide range of undergraduate and postgraduate programs designed to meet the demands of the industry.</p>
        
        <div className="departments-grid">
          <div className="department-card">
            <i className="fas fa-laptop-code department-icon"></i>
            <h3>Computer Science</h3>
            <p>Innovate with cutting-edge technology in AI, machine learning, and software development.</p>
          </div>
          <div className="department-card">
            <i className="fas fa-cogs department-icon"></i>
            <h3>Mechanical Engineering</h3>
            <p>Design and build the machines of tomorrow with a focus on robotics and automation.</p>
          </div>
          <div className="department-card">
            <i className="fas fa-hard-hat department-icon"></i>
            <h3>Civil Engineering</h3>
            <p>Shape the world by designing and maintaining infrastructure, from smart cities to sustainable structures.</p>
          </div>
          <div className="department-card">
            <i className="fas fa-broadcast-tower department-icon"></i>
            <h3>Electronics & Telecomm</h3>
            <p>Connect the world with advanced studies in communication networks and embedded systems.</p>
          </div>
          
          {/* --- NEW DEPARTMENT CARD --- */}
          <div className="department-card">
            <i className="fas fa-atom department-icon"></i>
            <h3>Chemical Engineering</h3>
            <p>Develop sustainable solutions and advanced materials, from pharmaceuticals to energy production.</p>
          </div>
          
          {/* --- NEW DEPARTMENT CARD --- */}
          <div className="department-card">
            <i className="fas fa-industry department-icon"></i>
            <h3>Production Engineering</h3>
            <p>Optimize manufacturing processes, improve quality control, and manage complex supply chains.</p>
          </div>
          
        </div>
      </div>

      {/* --- "WHY CHOOSE US" SECTION --- */}
      <div className="features-section">
        <div className="App-content">
          <h2 style={{textAlign: 'center'}}>Why Choose DYPCET?</h2>
          <div className="features-grid">
            
            <div className="feature-card">
              <i className="fas fa-users-gear feature-icon"></i>
              <h3>Experienced Faculty</h3>
              <p>Learn from industry experts and dedicated academics who are leaders in their fields.</p>
            </div>
            
            <div className="feature-card">
              <i className="fas fa-flask feature-icon"></i>
              <h3>State-of-the-art Labs</h3>
              <p>Gain hands-on experience with the latest technology in our advanced, well-equipped laboratories.</p>
            </div>
            
            <div className="feature-card">
              <i className="fas fa-briefcase feature-icon"></i>
              <h3>Strong Placement Cell</h3>
              <p>Benefit from our robust placement assistance, connecting you with top companies for internships and careers.</p>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default Home;