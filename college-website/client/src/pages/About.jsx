import React from 'react';
import '../App.css';

function About() {
  return (
    <div>
      {/* We'll use a "jumbotron" style header for this page,
        similar to our hero but simpler.
      */}
      <div className="page-header">
        <h1>About DYPCET</h1>
        <p>Fostering innovation and excellence since our inception.</p>
      </div>

      {/* Main content box */}
      <div className="App-content">
        <h2>About D.Y. Patil College of Engineering & Technology, Kolhapur</h2>
        <p>
          D.Y. Patil College of Engineering and Technology (DYPCET), located in Kasaba Bawada, Kolhapur, is a premier institution dedicated to excellence in engineering and technology. Since its establishment in 1984, DYPCET has been a leader in technical education in the region.
        </p>
        <p>
          We are committed to providing a world-class education that fosters innovation, critical thinking, and a drive for excellence. Our state-of-the-art campus, experienced faculty, and rigorous academic programs provide students with the tools they need to succeed in the modern world. The college is accredited by NAAC with an 'A' Grade, a testament to our high standards of quality.
        </p>
      </div>

      {/* --- NEW: Mission & Vision Section --- */}
      <div className="mission-vision-section">
        <div className="App-content">
          <div className="mission-vision-grid">
            <div className="mission-card">
              <i className="fas fa-bullseye icon-large"></i>
              <h3>Our Mission</h3>
              <p>To deliver quality technical education, nurture students' skills, and foster a spirit of innovation and research, enabling them to excel as professionals and leaders who contribute to society's well-being.</p>
            </div>
            <div className="vision-card">
              <i className="fas fa-eye icon-large"></i>
              <h3>Our Vision</h3>
              <p>To be a center of excellence in technical education, globally recognized for our academic rigor, cutting-edge research, and the development of socially responsible engineering graduates.</p>
            </div>
          </div>
        </div>
      </div>

      {/* --- NEW: Director's Message Section --- */}
      <div className="App-content">
        <h2>From the Director's Desk</h2>
        <div className="director-message">
          <img
            src="https://via.placeholder.com/200" // A placeholder image
            alt="Director of DYPCET"
            className="director-image"
          />
          <div>
            <h3>Dr. A. N. Authorit</h3>
            <p className="director-title">Director, DYPCET</p>
            <p>
              "It is my great pleasure to welcome you to DYPCET. We are living in an era of unprecedented technological advancement, and the need for skilled, innovative engineers has never been greater. Here at DYPCET, we are dedicated to providing not just a degree, but a deep and transformative educational experience. Our focus is on holistic development, combining academic rigor with practical skills and ethical values. We are proud of our students, our faculty, and our legacy of excellence. We invite you to join us on this remarkable journey."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;