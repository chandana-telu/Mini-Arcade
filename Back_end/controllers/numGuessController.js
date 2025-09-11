const HighScore = require("../model/numGuessScore");

// Get top 10 high scores
const getHighScores = async (req, res) => {
  try {
    const scores = await HighScore.find().sort({ score: -1 }).limit(10);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Add new high score
const addHighScore = async (req, res) => {
  const { name, attemptsUsed } = req.body;

  if (!name || attemptsUsed === undefined) {
    return res.status(400).json({ error: "Name and attemptsUsed are required" });
  }

  const maxAttempts = 5;
  const score = Math.max(100 - (attemptsUsed - 1) * 20, 0);

  try {
    const newScore = new HighScore({
      name,
      score,
      finishedAt: new Date()
    });

    await newScore.save();

    const formattedDateTime = newScore.finishedAt.toLocaleString("en-GB", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });

    res.json({
      message: "Score saved successfully",
      id: newScore._id,
      name,
      score,
      finishedAt: formattedDateTime
    });

  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { getHighScores, addHighScore };
