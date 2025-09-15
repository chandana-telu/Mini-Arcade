const MemoryScore = require('../model/MemoryScore'); 

const getMemoryScores = async (req, res) => {
  try {
    const scores = await MemoryScore.find().sort({ score: -1 });
    res.json(scores);
  } catch (err) {
    console.error('Error fetching scores:', err);
    res.status(500).json({ error: 'Server error while fetching scores' });
  }
};

const addMemoryScore = async (req, res) => {
  try {
    const { name, turns } = req.body;

    if (!name || turns == null) {
      return res.status(400).json({ message: "Name and turns are required" });
    }

    // Calculate score with penalty logic
    let penalty = 0;
    if (turns > 15) penalty = (turns - 15) * 25;
    const finalScore = Math.max(1000 - penalty, 0);

    const now = new Date();

    // Create new MemoryScore document
    const newScore = new MemoryScore({
      name,
      gameName: "Memory Game",   
      turns,
      score: finalScore,
      finishedAt: now            
      
    });

    await newScore.save();

    res.json({
      message: "Score saved successfully",
      name,
      score: finalScore,
      turns,
      gameName: "Memory Game",
      finishedAt: now
    });

  } catch (err) {
    console.error('Error saving score:', err);
    res.status(500).json({ error: 'Server error while saving score' });
  }
};

// Export controller functions
module.exports = { getMemoryScores, addMemoryScore };
