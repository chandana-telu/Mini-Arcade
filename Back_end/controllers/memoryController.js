const MemoryScore = require("../model/MemoryScore");

// GET top 10 scores
export const getMemoryScores = async (req, res) => {
  try {
    const scores = await MemoryScore.find().sort({ score: -1 }).limit(10);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST new score
export const addMemoryScore = async (req, res) => {
  try {
    const { name, turns } = req.body;

    if (!name || turns == null) {
      return res.status(400).json({ message: "Name and turns are required" });
    }

    // Calculate score from turns
    let penalty = 0;
    if (turns > 15) penalty = (turns - 15) * 25;
    const finalScore = Math.max(1000 - penalty, 0);

    // Save name, score, and finishedAt time
    const newScore = new MemoryScore({
      name,
      score: finalScore,
      finishedAt: new Date()
    });

    await newScore.save();

    // Format finishedAt as "dd/mm/yyyy, HH:MM:SS"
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
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};