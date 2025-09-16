// controllers/leaderboardController.js
const TetrisScore = require("../model/tetrisScore");
const MemoryScore = require("../model/memoryScore");
const NumberGuessScore = require("../model/numberGuessScore"); 
const Snake = require("./model/SnakkeScore")

const scoreModels = {
  tetris: TetrisScore,
  memory: MemoryScore,
  numberguess: NumberGuessScore,
  snake: Snake
  // add other games here
};

exports.getLeaderboard = async (req, res) => {
  try {
    const { game } = req.params;
    const Model = scoreModels[game];

    if (!Model) {
      return res.status(400).json({ message: "Invalid game name" });
    }

    const scores = await Model.find()
      .sort({ score: -1 })
      .limit(10);

    res.json(scores);
  } catch (err) {
    res.status(500).json({ message: "Error fetching leaderboard", err });
  }
};
