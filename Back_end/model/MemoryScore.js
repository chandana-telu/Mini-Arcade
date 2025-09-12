import mongoose from "mongoose";

const memoryScoreSchema = new mongoose.Schema({
  name: { type: String, required: true },
  gameName: { type: String, default: "MemoryGame" },
  turns: { type: Number, required: true },
  score: { type: Number, required: true },
  dateTime: { type: Date, default: Date.now }
});

export default mongoose.model("MemoryScore", memoryScoreSchema);
