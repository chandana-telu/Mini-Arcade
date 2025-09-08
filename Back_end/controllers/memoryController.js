const MemoryScore = require("../models/MemoryScore");

exports.saveScore = async (req, res) => {
  try {
    const { moves, timeTaken } = req.body;

    const newScore = new MemoryScore({
      user: req.user.id,
      moves,
      timeTaken
    });

    await newScore.save();
    res.status(201).json({ message: "✅ Memory game score saved", score: newScore });
  } catch (err) {
    res.status(500).json({ message: "❌ Error saving memory game score", error });
  }
};

exports.getScores = async (req, res) => {
  try {
    const scores = await MemoryScore.find().populate("user", "username")
      .sort({ moves: 1, timeTaken: 1 })
      .limit(10);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching leaderboard", error });
  }
};
