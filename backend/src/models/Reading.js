const mongoose = require('mongoose');

const ReadingSchema = new mongoose.Schema(
  {
    timestamp: { type: Date, required: true, index: true },
    temperature: { type: Number, required: true },
    humidity: { type: Number, required: true },
  },
  { collection: 'readings' }
);

module.exports = mongoose.model('Reading', ReadingSchema);