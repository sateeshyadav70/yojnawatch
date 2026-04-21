const Notices = require('../models/Notices');

exports.getNotices = async (req, res) => {
  try {
    const notices = await Notices.find().sort({ uploadedAt: -1 }).limit(100);
    res.json(notices);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
