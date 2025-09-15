const Score = require("../model/SnakeScore");

// Get top scores for Snake
exports.getTopScores = async (req, res) => {
  try {
    const scores = await Score.find({ gameName: "Snake" })
      .sort({ score: -1 })
      .limit(10);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Post a new score
exports.createScore = async (req, res) => {
  const { score } = req.body;

  if (score == null) {
    return res.status(400).json({ message: "Score is required" });
  }

  try {
    const username = req.user.username; // from JWT auth middleware

    let existingScore = await Score.findOne({ username, gameName: "Snake" });

    if (existingScore) {
      // Initialize oldScores if missing
      existingScore.oldScores = existingScore.oldScores || [];

      // Always push current attempt to history
      existingScore.oldScores.push(score);

      // Update best score only if new score is higher

       
      if (score > existingScore.score) {
        existingScore.score = score;
        existingScore.finishedAt = new Date();
      }

      await existingScore.save();

      return res.status(200).json({
        message: "Score updated successfully",
        username,
        score: existingScore.score,       // best score only
        oldScores: existingScore.oldScores, // all attempts
        finishedAt: existingScore.finishedAt,
      });
    }

    // No previous score, create new
    const newScore = new Score({
      username,
      score,
      gameName: "Snake",
      oldScores: [score], // first attempt
      finishedAt: new Date(),
    });
    await newScore.save();

    return res.status(201).json({
      message: "Score saved successfully",
      username,
      score: newScore.score,
      oldScores: newScore.oldScores,
      finishedAt: newScore.finishedAt,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};