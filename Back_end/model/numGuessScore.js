import mongoose from "mongoose";

const numGuessScoreSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    score: { type: Number, required: true },       // store calculated score
    finishedAt: { type: Date, required: true },    // store game finish time
  },
  { _id: true } // enable _id, remove default timestamps
);

// "NumGuessScore" is the JS model name, "numGuessScores" is the MongoDB collection
export default mongoose.model("NumGuessScore", numGuessScoreSchema, "numGuessScores");
