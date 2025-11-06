const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// This is our "blueprint" for a course
const courseSchema = new Schema({
  title: {
    type: String,
    required: true // The title is mandatory
  },
  department: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: false // This field is optional
  }
});

// We create a "Model" from the blueprint and export it
// Mongoose will automatically create a "courses" collection in the DB
module.exports = mongoose.model('Course', courseSchema);