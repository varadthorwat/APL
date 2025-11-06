import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function FacultyPage() {
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    // Fetch data from our new faculty API endpoint
    axios.get('/api/faculty')
      .then(response => {
        setFaculty(response.data);
      })
      .catch(error => console.error('Error fetching faculty:', error));
  }, []);

  return (
    // --- WRAPPER ADDED HERE ---
    <div className="App-content">
      <h2>Meet Our Faculty</h2>
      <p>The dedicated professors and staff at DYPCET.</p>

      {faculty.length === 0 ? (
        <p>Loading faculty data...</p>
      ) : (
        <ul>
          {/* Loop over the faculty array and display each member */}
          {faculty.map(member => (
            <li key={member._id}>
              {/* We can add a placeholder image if no imageUrl is provided */}
              <img 
                src={member.imageUrl || 'https://via.placeholder.com/150'} 
                alt={member.name} 
                style={{ width: '150px', height: '150px', objectFit: 'cover', borderRadius: '50%', float: 'left', marginRight: '1rem' }}
              />
              <h3>{member.name}</h3>
              <p><strong>{member.title}</strong></p>
              <p><strong>Department:</strong> {member.department}</p>
              <p>{member.bio}</p>
              <div style={{ clear: 'both' }}></div> {/* Clear the float */}
            </li>
          ))}
        </ul>
      )}
    </div>
    // --- AND CLOSED HERE ---
  );
}

export default FacultyPage;