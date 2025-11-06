import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function FacultyManager() {
  const [faculty, setFaculty] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    title: '',
    bio: '',
    imageUrl: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios.get('/api/faculty')
      .then(response => setFaculty(response.data))
      .catch(error => console.error('Error fetching faculty:', error));
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`/api/faculty/${editingId}`, formData)
        .then(response => {
          setFaculty(faculty.map(member =>
            member._id === editingId ? response.data : member
          ));
          handleCancelEdit();
        })
        .catch(error => console.error('Error updating faculty:', error));
    } else {
      axios.post('/api/faculty', formData)
        .then(response => {
          setFaculty([...faculty, response.data]);
          handleCancelEdit();
        })
        .catch(error => console.error('Error creating faculty:', error));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this faculty member?')) {
      axios.delete(`/api/faculty/${id}`)
        .then(() => {
          setFaculty(faculty.filter(member => member._id !== id));
        })
        .catch(error => console.error('Error deleting faculty:', error));
    }
  };

  const handleEditClick = (member) => {
    setFormData({
      name: member.name,
      department: member.department,
      title: member.title,
      bio: member.bio || '', // Handle optional fields
      imageUrl: member.imageUrl || ''
    });
    setEditingId(member._id);
  };

  const handleCancelEdit = () => {
    setFormData({ name: '', department: '', title: '', bio: '', imageUrl: '' });
    setEditingId(null);
  };

  return (
    <div>
      <h2>{editingId ? 'Edit Faculty Member' : 'Add New Faculty Member'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input type="text" name="name" value={formData.name} onChange={handleInputChange} required />
        </div>
        <div>
          <label>Department: </label>
          <input type="text" name="department" value={formData.department} onChange={handleInputChange} required />
        </div>
        <div>
          <label>Title (e.g., Professor): </label>
          <input type="text" name="title" value={formData.title} onChange={handleInputChange} required />
        </div>
        <div>
          <label>Bio/Description: </label>
          <input type="text" name="bio" value={formData.bio} onChange={handleInputChange} />
        </div>
        <div>
          <label>Image URL: </label>
          <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} />
        </div>
        <button type="submit">{editingId ? 'Update Faculty' : 'Add Faculty'}</button>
        {editingId && (<button type="button" onClick={handleCancelEdit} className="btn-cancel">Cancel</button>)}
      </form>

      <hr />

      <h2>Manage Faculty</h2>
      <ul>
        {faculty.map(member => (
          <li key={member._id}>
            <h3>{member.name}</h3>
            <p><strong>{member.title}</strong> - {member.department}</p>
            <button onClick={() => handleEditClick(member)} className="btn-edit">Edit</button>
            <button onClick={() => handleDelete(member._id)} className="btn-delete">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FacultyManager;