const mongoose = require('mongoose');

const userProgressSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  coursesCompleted: { type: Number, default: 0 },
  goalsCompleted: { type: Number, default: 0 },
  studyMinutes: { type: Number, default: 0 },
  category: String
});

module.exports = mongoose.model('UserProgress', userProgressSchema);