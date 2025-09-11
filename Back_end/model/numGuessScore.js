const mongoose = require("mongoose");

const highScoreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  score: { type: Number, required: true },
  finishedAt: { type: Date, required: true }
});

// Use existing model if it exists, otherwise create it
const NumGuessScore = mongoose.models.NumGuessScore || mongoose.model("NumGuessScore", highScoreSchema, "numGuessScores");

module.exports = NumGuessScore;
