const mongoose = require('mongoose');

const ProjectsSchema = new mongoose.Schema({
  name: { type: String, required: true },
  status: { type: String, default: 'pending' },
  fundsAllocated: { type: Number, default: 0 },
  fundsSpent: { type: Number, default: 0 },
  startDate: { type: Date },
  endDate: { type: Date },
  description: { type: String }
});

module.exports = mongoose.model('Projects', ProjectsSchema);
