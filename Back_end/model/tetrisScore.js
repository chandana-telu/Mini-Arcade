import mongoose from "mongoose";

const tetrisSchema = new mongoose.Schema({
  name: { type: String, required: true },
  score: { type: Number, required: true },
}, { timestamps: true });

export default mongoose.model("TetrisScore", tetrisSchema, "tetrisScores");
