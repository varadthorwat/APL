const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const facultySchema = new Schema({
  name: {
    type: String,
    required: true
  },
  department: {
    type: String,
    required: true
  },
  title: {
    type: String, // e.g., "Professor", "Assistant Professor"
    required: true
  },
  bio: {
    type: String // A short description
  },
  // We can add a field for a photo URL
  imageUrl: {
    type: String
  }
});

module.exports = mongoose.model('Faculty', facultySchema);