import mongoose from "mongoose";

const numGuessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  score: { type: Number, required: true },
  finishedAt: { type: Date, required: true }
});

export default mongoose.model("HighScore", numGuessSchema, "numGuessScores");
