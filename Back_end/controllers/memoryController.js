const MemoryScore = require("../model/MemoryScore.js");

const getMemoryScores = async (req, res) => { 
  try { 
    const scores = await MemoryScore.find().sort({ score: -1 });
    res.json(scores);
  } catch (err) { 
    console.error("Error fetching scores:", err); 
    res.status(500).json({ error: "Server error while fetching scores" }); 
  } 
};

const addMemoryScore = async (req, res) => {
  try {
    const { turns } = req.body;

    if (turns == null) {
      return res.status(400).json({ message: "Turns are required" });
    }

    // Score calculation
    let penalty = 0;
    if (turns > 15) penalty = (turns - 15) * 25;
    const finalScore = Math.max(1000 - penalty, 0);

    const now = new Date();

    // 🔍 Check if user already has a score
    let existingScore = await MemoryScore.findOne({
      username: req.user.username, // from auth middleware
      gameName: "MemoryGame",
    });

    if (existingScore) {
      // Always initialize oldScores
      existingScore.oldScores = existingScore.oldScores || [];

      // Push this new attempt into history
      existingScore.oldScores.push(finalScore);

      // ✅ Update only if new score is higher
      if (finalScore > existingScore.score) {
        existingScore.score = finalScore;
        existingScore.turns = turns;
        existingScore.finishedAt = now;
      }

      await existingScore.save();

      return res.json({
        message: "Score updated successfully",
        username: req.user.username,
        score: existingScore.score,          // best score only
        oldScores: existingScore.oldScores,  // all attempts
        turns: existingScore.turns,
        gameName: existingScore.gameName,
        finishedAt: existingScore.finishedAt,
      });
    }

    // 🆕 If no score exists, create new
    const newScore = new MemoryScore({
      username: req.user.username,
      gameName: "MemoryGame",
      turns,
      score: finalScore,
      oldScores: [finalScore], // first attempt
      finishedAt: now,
    });

    await newScore.save();

    return res.json({
      message: "Score saved successfully",
      username: req.user.username,
      score: newScore.score,
      oldScores: newScore.oldScores,
      turns: newScore.turns,
      gameName: newScore.gameName,
      finishedAt: newScore.finishedAt,
    });
  } catch (err) {
    console.error("Error saving score:", err);
    res.status(500).json({ error: "Server error while saving score" });
  }
};

module.exports = {
  getMemoryScores,
  addMemoryScore,
};
