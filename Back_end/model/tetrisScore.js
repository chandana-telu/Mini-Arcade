const mongoose = require("mongoose");

const tetrisSchema = new mongoose.Schema({
  username: { type: String, required: true, unique:true },
  score: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model("TetrisScore", tetrisSchema);
// export default mongoose.model("TetrisScores", tetrisSchema, "tetrisScores");
