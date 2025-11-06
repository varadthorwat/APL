import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  // We removed all the inline styles
  return (
    <nav className="navbar"> {/* <-- Use the CSS class */}
      <Link to="/">Home</Link>
      <Link to="/about">About Us</Link>
      <Link to="/courses">Courses</Link>
      <Link to="/faculty">Faculty</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/admin">Admin Panel</Link>
    </nav>
  );
}

export default Navbar;