import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

// Note: We renamed the function to CourseManager
function CourseManager() {
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    description: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios.get('/api/courses')
      .then(response => setCourses(response.data))
      .catch(error => console.error('Error fetching courses:', error));
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      axios.put(`/api/courses/${editingId}`, formData)
        .then(response => {
          setCourses(courses.map(course =>
            course._id === editingId ? response.data : course
          ));
          handleCancelEdit();
        })
        .catch(error => console.error('Error updating course:', error));
    } else {
      axios.post('/api/courses', formData)
        .then(response => {
          setCourses([...courses, response.data]);
          handleCancelEdit();
        })
        .catch(error => console.error('Error creating course:', error));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      axios.delete(`/api/courses/${id}`)
        .then(() => {
          setCourses(courses.filter(course => course._id !== id));
        })
        .catch(error => console.error('Error deleting course:', error));
    }
  };

  const handleEditClick = (course) => {
    setFormData({
      title: course.title,
      department: course.department,
      description: course.description
    });
    setEditingId(course._id);
  };

  const handleCancelEdit = () => {
    setFormData({ title: '', department: '', description: '' });
    setEditingId(null);
  };

  return (
    <div>
      <h2>{editingId ? 'Edit Course' : 'Add a New Course'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title: </label>
          <input type="text" name="title" value={formData.title} onChange={handleInputChange} required />
        </div>
        <div>
          <label>Department: </label>
          <input type="text" name="department" value={formData.department} onChange={handleInputChange} required />
        </div>
        <div>
          <label>Description: </label>
          <input type="text" name="description" value={formData.description} onChange={handleInputChange} />
        </div>
        <button type="submit">{editingId ? 'Update Course' : 'Add Course'}</button>
        {editingId && (<button type="button" onClick={handleCancelEdit} className="btn-cancel">Cancel</button>)}
      </form>

      <hr />

      <h2>Manage Courses</h2>
      <ul>
        {courses.map(course => (
          <li key={course._id}>
            <h3>{course.title}</h3>
            <p><strong>Department:</strong> {course.department}</p>
            <button onClick={() => handleEditClick(course)} className="btn-edit">Edit</button>
            <button onClick={() => handleDelete(course._id)} className="btn-delete">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CourseManager;