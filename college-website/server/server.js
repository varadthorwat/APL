const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Import cors
require('dotenv').config();

const app = express();
const port = 5000;

// --- Middleware ---
app.use(cors()); // Use cors to allow cross-origin requests
app.use(express.json()); // This allows our server to accept and parse JSON
// ------------------

// --- MongoDB Connection ---
const mongoURI = process.env.MONGO_URI;
mongoose.connect(mongoURI)
  .then(() => console.log('Successfully connected to MongoDB!'))
  .catch(err => console.error('MongoDB connection error:', err));
// --------------------------

// --- API Routes ---
// Import all your routes
const courseRoutes = require('./routes/courseRoutes');
const authRoutes = require('./routes/authRoutes');
const facultyRoutes = require('./routes/facultyRoutes'); // <-- IMPORT IT

// Tell Express to use all your routes
app.use('/api/courses', courseRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/faculty', facultyRoutes); // <-- USE IT

// We'll keep our original test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from your backend server!' });
});
// ------------------

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});