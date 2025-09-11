// controllers/MemoryController.js

const MemoryScore = require('../model/MemoryScore'); // Make sure path is correct

// GET top 10 scores
const getMemoryScores = async (req, res) => {
  try {
    // Fetch top 10 scores sorted descending
    const scores = await MemoryScore.find().sort({ score: -1 }).limit(10);
    res.json(scores);
  } catch (err) {
    console.error('Error fetching scores:', err);
    res.status(500).json({ error: 'Server error while fetching scores' });
  }
};

// POST new score
const addMemoryScore = async (req, res) => {
  try {
    const { name, turns } = req.body;

    // Validate input
    if (!name || turns == null) {
      return res.status(400).json({ message: "Name and turns are required" });
    }

    // Calculate score with penalty
    let penalty = 0;
    if (turns > 15) penalty = (turns - 15) * 25;
    const finalScore = Math.max(1000 - penalty, 0);

    // Create new MemoryScore document
    const newScore = new MemoryScore({
      name,
      score: finalScore,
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
      hour12: false,
    });

    res.json({
      message: "Score saved successfully",
      name,
      score: finalScore,
      finishedAt: formattedDateTime
    });

  } catch (err) {
    console.error('Error saving score:', err);
    res.status(500).json({ error: 'Server error while saving score' });
  }
};

// Export controller functions
module.exports = { getMemoryScores, addMemoryScore };
