const mongoose = require('mongoose');

const goalSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  targetDate: Date,
  milestones: [{
    title: String,
    completed: { type: Boolean, default: false },
    completedAt: Date
  }],
  progress: { type: Number, default: 0 },
  status: { type: String, enum: ['Active', 'Completed', 'Paused'], default: 'Active' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Goal', goalSchema);