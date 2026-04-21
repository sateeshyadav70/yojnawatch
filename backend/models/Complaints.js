const mongoose = require('mongoose');

const ComplaintsSchema = new mongoose.Schema({
  name: { type: String },
  phone: { type: String },
  category: { type: String },
  photos: [{ type: String }],
  location: { type: String },
  description: { type: String },
  status: { type: String, default: 'received' },
  assignedOfficer: { type: String },
  lastUpdated: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Complaints', ComplaintsSchema);
