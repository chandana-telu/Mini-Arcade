const TicTacToeScore = require("../models/TicTacToeScore");

exports.saveResult = async (req, res) => {
  try {
    const { result } = req.body;

    const newResult = new TicTacToeScore({
      user: req.user.id,
      result
    });

    await newResult.save();
    res.status(201).json({ message: "✅ Result saved", result: newResult });
  } catch (err) {
    res.status(500).json({ message: "❌ Error saving result", error });
  }
};

exports.getResults = async (req, res) => {
  try {
    const results = await TicTacToeScore.find().populate("user", "username")
      .sort({ date: -1 })
      .limit(10);
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: "❌ Error fetching leaderboard", error });
  }
};
