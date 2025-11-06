const express = require('express');
const router = express.Router();
const Course = require('../models/Course'); // Import our Course model

// --- 1. GET all courses ---
// Endpoint: GET /api/courses
router.get('/', async (req, res) => {
  try {
    const courses = await Course.find(); // Find all documents in the Course collection
    res.json(courses); // Send them back as JSON
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --- 2. POST a new course ---
// Endpoint: POST /api/courses
router.post('/', async (req, res) => {
  // Create a new Course object based on the request body
  const newCourse = new Course({
    title: req.body.title,
    department: req.body.department,
    description: req.body.description
  });

  try {
    const savedCourse = await newCourse.save(); // Save the new course to the DB
    res.status(201).json(savedCourse); // Send back the new course with a 201 "Created" status
  } catch (err) {
    res.status(400).json({ message: 'Error saving course' });
  }
});

// ... (your GET and POST routes are above this) ...

// --- 3. DELETE a course ---
// Endpoint: DELETE /api/courses/:id
// We use :id to create a dynamic route, so /api/courses/123 or /api/courses/abc
router.delete('/:id', async (req, res) => {
  try {
    // req.params.id will contain the ID from the URL
    const deletedCourse = await Course.findByIdAndDelete(req.params.id);

    if (!deletedCourse) {
      // If no course was found with that ID
      return res.status(404).json({ message: 'Course not found' });
    }

    // Send back a success message
    res.json({ message: 'Course deleted successfully', deletedCourse: deletedCourse });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});  
         
   // ... (your GET, POST, and DELETE routes are above this) ...

// --- 4. UPDATE a course ---
// Endpoint: PUT /api/courses/:id
router.put('/:id', async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id, // The ID of the course to find
      req.body,      // The new data to update it with (from the form)
      { new: true }  // This option tells Mongoose to send back the *newly updated* document
    );

    if (!updatedCourse) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(updatedCourse); // Send back the updated course
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

 // This line should already be at the bottom




module.exports = router; // Export the router