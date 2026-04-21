const Schemes = require('../models/Schemes');

exports.getSchemes = async (req, res) => {
  try {
    const schemes = await Schemes.find().sort({ startDate: -1 }).limit(100);
    res.json(schemes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
