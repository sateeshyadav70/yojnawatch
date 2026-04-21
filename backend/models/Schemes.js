const mongoose = require('mongoose');

const SchemesSchema = new mongoose.Schema({
  name: { type: String, required: true },
  department: { type: String },
  fundAllocated: { type: Number, default: 0 },
  eligibility: { type: String },
  status: { type: String, default: 'active' },
  startDate: { type: Date },
  endDate: { type: Date },
  description: { type: String }
});

module.exports = mongoose.model('Schemes', SchemesSchema);
