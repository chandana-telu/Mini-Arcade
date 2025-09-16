const mongoose = require("mongoose")

const memoryScoreSchema = new mongoose.Schema({
  username: { type: String, required: true },
  gameName: { type: String, required: true, default: "MemoryGame" },
  turns: { type: Number, required: true },
  score: { type: Number, required: true },       // best score
  oldScores: { type: [Number], default: [] },    // history of all attempts
  finishedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("MemoryScore", memoryScoreSchema)