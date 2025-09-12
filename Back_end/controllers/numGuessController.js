const HighScore = require("../model/numGuessScore");

const getHighScores = async (req, res) => {
  try {
    const scores = await HighScore.find()
      .sort({ score: -1 })
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

const addHighScore = async (req, res) => {
  const { attemptsUsed } = req.body;

  if (attemptsUsed === undefined) {
    return res.status(400).json({ error: "attemptsUsed is required" });
  }

  const maxAttempts = 5;
  const newScore = Math.max(100 - (attemptsUsed - 1) * 20, 0);

  try {
   
    let existingScore = await HighScore.findOne({
      username: req.user.username,
      game: "NumberGuess",
    });

    if (existingScore) {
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

    const scoreDoc = new HighScore({  // creates new document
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
