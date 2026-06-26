const mongoose = require('mongoose');

// Single-document collection — there's only ever one settings record.
const settingsSchema = new mongoose.Schema({
  shopName: { type: String, default: 'Master Photostate & Telecom' },
  address:  { type: String, default: '15, Surma Market, Sylhet-3100' },
  phone:    { type: String, default: '01726 308391' },
});

module.exports = mongoose.model('Settings', settingsSchema);
