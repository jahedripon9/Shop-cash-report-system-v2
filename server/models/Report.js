const mongoose = require('mongoose');

const denomSchema = new mongoose.Schema({
  1000: { type: Number, default: 0 },
  500:  { type: Number, default: 0 },
  200:  { type: Number, default: 0 },
  100:  { type: Number, default: 0 },
  50:   { type: Number, default: 0 },
  20:   { type: Number, default: 0 },
  10:   { type: Number, default: 0 },
  5:    { type: Number, default: 0 },
  2:    { type: Number, default: 0 },
  1:    { type: Number, default: 0 },
}, { _id: false });

const reportSchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true }, // "YYYY-MM-DD"
  openingBalance: { type: Number, default: 0 },
  day: denomSchema,
  night: denomSchema,
  expenses: {
    internet:   { type: Number, default: 0 },
    stationery: { type: Number, default: 0 },
    snacks:     { type: Number, default: 0 },
    others:     { type: Number, default: 0 },
  },
  extraIncome: { type: Number, default: 0 },
  submittedBy: { type: String, default: 'Jahed' },
  // Computed totals — stored for fast listing/history queries
  totalDayCash:   { type: Number, default: 0 },
  totalNightCash: { type: Number, default: 0 },
  totalExpenses:  { type: Number, default: 0 },
  receiveAmount:  { type: Number, default: 0 },
  status: { type: String, default: 'Closed' },
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema);
