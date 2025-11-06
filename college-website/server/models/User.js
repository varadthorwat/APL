const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true, // No two users can have the same username
    trim: true     // Removes whitespace
  },
  password: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('User', userSchema);