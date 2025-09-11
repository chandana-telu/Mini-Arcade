const mongoose = require("mongoose");

const highScoreSchema = new mongoose.Schema({
  username: { type: String, required: true },   // from register/login
  game: { type: String, required: true, default: "NumberGuess" },       // e.g. "NumberGuess"
  attemptsUsed: { type: Number, required: true },
  score: { type: Number, required: true },
  finishedAt: { type: Date, default: Date.now }
});

// ✅ Use existing model if available (prevents overwrite on hot reload)
const NumGuessScore =
  mongoose.models.NumGuessScore ||
  mongoose.model("NumGuessScore", highScoreSchema, "numGuessScores");

module.exports = NumGuessScore;
