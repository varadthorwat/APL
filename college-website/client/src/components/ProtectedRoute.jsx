import React from 'react';
import { Navigate } from 'react-router-dom';

// This component will be our "guard"
function ProtectedRoute({ children }) {
  // Check if the token exists in localStorage
  const token = localStorage.getItem('token');

  if (!token) {
    // If no token is found, redirect the user to the /login page
    return <Navigate to="/login" replace />;
  }

  // If a token is found, render the component that was passed in
  // (in our case, this will be the <Admin /> page)
  return children;
}

export default ProtectedRoute;