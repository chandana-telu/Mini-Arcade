const mongoose = require("mongoose");

const highScoreSchema = new mongoose.Schema({
  username: { type: String, required: true },   
  game: { type: String, required: true, default: "NumberGuess" },     
  attemptsUsed: { type: Number, required: true },
  score: { type: Number, required: true },
  oldScores: { type: [Number], default: [] },
  finishedAt: { type: Date, default: Date.now }
});

const NumGuessScore = mongoose.models.NumGuessScore || mongoose.model("NumGuessScore", highScoreSchema, "numGuessScores");

module.exports = NumGuessScore;