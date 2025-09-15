const TetrisScore = require("../model/tetrisScore");
const api = require("../utils/generateToken")

exports.saveScore = async (req, res) => {
  try {
    const { score } = req.body;
    console.log("Received score:", score, "from user:", req.user.id);

    const newScore = new TetrisScore({
      user: req.user.id,
      score
    });

    await newScore.save();
    console.log("Score saved successfully");

    res.status(201).json({ message: "Score Saved", score: newScore });
  } catch (err) {
    console.error("Error saving score:", err);
    res.status(500).json({ message: "Error saving score", err });
  }
};

exports.getScores = async (req, res) => {
    try {
        const scores = await TetrisScore.find()
            .populate('user', 'username')
            .sort({ score: -1 })
            .limit(10);

        res.json(scores);
    } catch (err) {
        res.status(500).json({ message: "Error fetching leaderboard", err });
    }
};
