const mongoose = require('mongoose');

const NoticesSchema = new mongoose.Schema({
  title: { type: String, required: true },
  body: { type: String },
  files: [{ type: String }],
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notices', NoticesSchema);
