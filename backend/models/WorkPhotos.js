const mongoose = require('mongoose');

const WorkPhotosSchema = new mongoose.Schema({
  projectName: { type: String },
  photoUrl: { type: String, required: true },
  status: { type: String, default: 'in-progress' },
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('WorkPhotos', WorkPhotosSchema);
