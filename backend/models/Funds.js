const mongoose = require('mongoose');

const FundsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  department: { type: String },
  amountReceived: { type: Number, default: 0 },
  amountSpent: { type: Number, default: 0 },
  date: { type: Date, default: Date.now },
  description: { type: String }
});

module.exports = mongoose.model('Funds', FundsSchema);
