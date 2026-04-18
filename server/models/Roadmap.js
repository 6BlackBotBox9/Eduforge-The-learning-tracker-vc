const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true },
  description: String,
  nodes: [{
    id: String,
    label: String,
    description: String,
    resources: [{ title: String, link: String }],
    completed: { type: Boolean, default: false }
  }],
  isTemplate: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Roadmap', roadmapSchema);