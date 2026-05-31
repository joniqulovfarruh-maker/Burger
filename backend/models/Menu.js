// Menu item model.
// Stores product metadata for the restaurant catalog.

const mongoose = require('mongoose');

const menuSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    default: 'burger'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('MenuItem', menuSchema);
