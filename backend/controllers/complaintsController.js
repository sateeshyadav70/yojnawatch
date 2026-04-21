const Complaints = require('../models/Complaints');

exports.createComplaint = async (req, res) => {
  try {
    const { name, phone, category, location, description } = req.body;
    const photos = [];
    if (req.files && req.files.length) {
      req.files.forEach(f => photos.push(`/uploads/${f.filename}`));
    }
    const complaint = new Complaints({ name, phone, category, location, description, photos });
    await complaint.save();
    res.status(201).json(complaint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getComplaintById = async (req, res) => {
  try {
    const complaint = await Complaints.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: 'Not found' });
    res.json(complaint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
