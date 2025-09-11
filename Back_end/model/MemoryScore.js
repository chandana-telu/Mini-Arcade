const mongoose = require('mongoose');

const memoryScoreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  score: { type: Number, required: true },
  finishedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('MemoryScore', memoryScoreSchema);
