const HighScore = require("../model/numGuessScore");

// Get top 10 high scores
const getHighScores = async (req, res) => {
  try {
    const scores = await HighScore.find()
      .sort({ score: -1 })
      .limit(10);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// Add or update high score
const addHighScore = async (req, res) => {
  const { attemptsUsed } = req.body;

  if (attemptsUsed === undefined) {
    return res.status(400).json({ error: "attemptsUsed is required" });
  }

  const maxAttempts = 5;
  const newScore = Math.max(100 - (attemptsUsed - 1) * 20, 0);

  try {
    // Check if user already has a score for this game
    let existingScore = await HighScore.findOne({
      username: req.user.username,
      game: "NumberGuess",
    });

    if (existingScore) {
      // Update only if new score is higher
      if (newScore > existingScore.score) {
        existingScore.score = newScore;
        existingScore.attemptsUsed = attemptsUsed;
        existingScore.finishedAt = new Date();
        await existingScore.save();
      }
      return res.json({
        message: "Score updated successfully",
        username: req.user.username,
        score: existingScore.score,
        attemptsUsed: existingScore.attemptsUsed,
        finishedAt: existingScore.finishedAt,
      });
    }

    // If user has no previous score, create a new one
    const scoreDoc = new HighScore({
      username: req.user.username,
      game: "NumberGuess",
      attemptsUsed,
      score: newScore,
    });

    await scoreDoc.save();

    return res.json({
      message: "Score saved successfully",
      username: req.user.username,
      score: scoreDoc.score,
      attemptsUsed: scoreDoc.attemptsUsed,
      finishedAt: scoreDoc.finishedAt,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = { getHighScores, addHighScore };
