const express = require('express');
const router = express.Router();
const Faculty = require('../models/Faculty'); // Import the new Faculty model

// --- 1. GET all faculty ---
router.get('/', async (req, res) => {
  try {
    const faculty = await Faculty.find();
    res.json(faculty);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --- 2. POST a new faculty member ---
router.post('/', async (req, res) => {
  // For a real app, you'd add token-based auth here to protect this route
  const newFaculty = new Faculty({
    name: req.body.name,
    department: req.body.department,
    title: req.body.title,
    bio: req.body.bio,
    imageUrl: req.body.imageUrl
  });

  try {
    const savedFaculty = await newFaculty.save();
    res.status(201).json(savedFaculty);
  } catch (err) {
    res.status(400).json({ message: 'Error saving faculty' });
  }
});

// --- 3. UPDATE a faculty member ---
router.put('/:id', async (req, res) => {
  // Add auth protection
  try {
    const updatedFaculty = await Faculty.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedFaculty) return res.status(404).json({ message: 'Faculty not found' });
    res.json(updatedFaculty);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --- 4. DELETE a faculty member ---
router.delete('/:id', async (req, res) => {
  // Add auth protection
  try {
    const deletedFaculty = await Faculty.findByIdAndDelete(req.params.id);
    if (!deletedFaculty) return res.status(404).json({ message: 'Faculty not found' });
    res.json({ message: 'Faculty deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;