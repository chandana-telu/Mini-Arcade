import mongoose from "mongoose";

const tetrisSchema = new mongoose.Schema({
  name: { type: mongoose.Schema.Types.ObjectId, required: true },
  score: { type: Number, required: true },
}, { timestamps: true });

export default mongoose.model("TetrisScore", tetrisSchema);
// export default mongoose.model("TetrisScores", tetrisSchema, "tetrisScores");
