const mongoose = require("mongoose");

const scoreSchema = new mongoose.Schema({
  username: { type: String, required: true },
  gameName: { type: String, default: "Snake" },
  score: { type: Number, required: true },
  oldScores: { type: [Number], default: [] },    // history of all attempts
  finishedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("SnakeScore", scoreSchema, "snakescores");