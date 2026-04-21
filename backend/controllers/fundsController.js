const Funds = require('../models/Funds');

exports.getFunds = async (req, res) => {
  try {
    const funds = await Funds.find().sort({ date: -1 }).limit(50);
    res.json(funds);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFundById = async (req, res) => {
  try {
    const fund = await Funds.findById(req.params.id);
    if (!fund) return res.status(404).json({ message: 'Not found' });
    res.json(fund);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new fund (admin)
exports.createFund = async (req, res) => {
  try {
    const { title, department, amountReceived, amountSpent, date, description } = req.body;
    const fund = new Funds({ title, department, amountReceived, amountSpent, date, description });
    const saved = await fund.save();

    // Emit socket event for realtime updates
    try {
      const io = req.app.get('io');
      if (io) {
        io.emit('fundUpdated', { action: 'created', fund: saved });
      }
    } catch (socketErr) {
      console.error('Socket emit error:', socketErr);
    }

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update an existing fund (admin)
exports.updateFund = async (req, res) => {
  try {
    const fund = await Funds.findById(req.params.id);
    if (!fund) return res.status(404).json({ message: 'Not found' });

    const updates = req.body;
    Object.assign(fund, updates);
    const saved = await fund.save();

    // Emit socket event for realtime updates
    try {
      const io = req.app.get('io');
      if (io) {
        io.emit('fundUpdated', { action: 'updated', fund: saved });
      }
    } catch (socketErr) {
      console.error('Socket emit error:', socketErr);
    }

    res.json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
