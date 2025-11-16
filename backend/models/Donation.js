const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema({
  donorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  amount: {
    type: Number,
    required: true,
    min: 0,
  },
  currency: {
    type: String,
    default: 'USD',
    enum: ['USD', 'EUR', 'GBP', 'CAD', 'AUD'],
  },
  description: {
    type: String,
    trim: true,
  },
  category: {
    type: String,
    enum: ['general', 'education', 'healthcare', 'environment', 'disaster-relief', 'other'],
    default: 'general',
  },
  status: {
    type: String,
    enum: ['pending', 'received', 'processed', 'cancelled'],
    default: 'pending',
  },
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Donation', donationSchema);
