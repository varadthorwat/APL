import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // We'll use this to redirect the user
import '../App.css';

function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 1. Send the login request to the backend
      const response = await axios.post('/api/auth/login', { username, password });

      // 2. If login is successful, the server sends back a token
      const { token } = response.data;

      // 3. Store the token in localStorage
      localStorage.setItem('token', token);

      // 4. Redirect the user to the admin page
      navigate('/admin');
    } catch (err) {
      // If login fails, show an error message
      setError('Invalid credentials. Please try again.');
      console.error('Login error:', err);
    }
  };

  return (
    // --- WRAPPER ADDED HERE ---
    <div className="App-content">
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username: </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        {/* Show an error message if one exists */}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
    // --- AND CLOSED HERE ---
  );
}

export default LoginPage;