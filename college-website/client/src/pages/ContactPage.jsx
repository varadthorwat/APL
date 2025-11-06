import React, { useState } from 'react';
import '../App.css';

function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleFormSubmit = (e) => {
    e.preventDefault(); // Prevent the form from actually submitting
    setFormSubmitted(true); // Show a thank you message
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Get in touch with DYPCET.</p>
      </div>

      <div className="App-content">
        <div className="contact-grid">

          {/* --- Left Column: Contact Details & Map --- */}
          <div className="contact-details">
            <h2>Get in Touch</h2>
            <p>
              Whether you are a prospective student, a parent, or an industry partner,
              we are here to answer your questions.
            </p>
            
            <div className="contact-info-item">
              <i className="fas fa-map-marker-alt contact-icon"></i>
              <div>
                <strong>Address:</strong>
                <p>
                  D.Y. Patil College of Engineering & Technology<br/>
                  Kasaba Bawada, Kolhapur, Maharashtra 416006
                </p>
              </div>
            </div>
            
            <div className="contact-info-item">
              <i className="fas fa-phone contact-icon"></i>
              <div>
                <strong>Phone:</strong>
                <p>(0231) 2601431 / 2601432</p>
              </div>
            </div>
            
            <div className="contact-info-item">
              <i className="fas fa-envelope contact-icon"></i>
              <div>
                <strong>Email:</strong>
                <p>contact@dypcet.ac.in</p>
              </div>
            </div>

            {/* --- Google Map Embed --- */}
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3820.724731174981!2d74.26900661486745!3d16.74015698847101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc101d14d3a433d%3A0x8613c2306c276375!2sD.Y.Patil%20College%20of%20Engineering%20%26%20Technology%2C%20Kolhapur!5e0!3m2!1sen!2sin!4v1675000000000!5m2!1sen!2sin"
                width="100%"
                height="350"
                style={{ border: 0, borderRadius: '8px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* --- Right Column: Contact Form --- */}
          <div className="contact-form-container">
            <h3>Send us a Message</h3>
            {formSubmitted ? (
              <div className="form-success-message">
                <strong>Thank you for your message!</strong>
                <p>We will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <div>
                  <label>Your Name</label>
                  <input type="text" name="name" required />
                </div>
                <div>
                  <label>Your Email</label>
                  <input type="email" name="email" required />
                </div>
                <div>
                  <label>Subject</label>
                  <input type="text" name="subject" />
                </div>
                <div>
                  <label>Your Message</label>
                  <textarea name="message" rows="6" required></textarea>
                </div>
                <button type="submit">Send Message</button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

export default ContactPage;