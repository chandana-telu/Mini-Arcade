const TetrisScore = require("../model/tetrisScore");

// ================= SAVE HIGHSCORE =================
exports.saveScore = async (req, res) => {
  try {
    const { score } = req.body;
    const username = req.user.username; // username from JWT

    console.log("Received score:", score, "from user:", username);

    // Find if user already has a high score entry
    let existingScore = await TetrisScore.findOne({ username: username });

    if (existingScore) {
      // If current score is greater, update it
      if (score > existingScore.score) {
        existingScore.score = score;
        await existingScore.save();
        console.log("High score updated successfully");
      } else {
        console.log("Score not higher than existing high score, no update");
      }
      // Return existing or updated score
      return res.status(200).json({ message: "High score checked", score: existingScore });
    }

    // If no existing record, create a new one
    const newScore = new TetrisScore({
      username: username, // storing username as string
      score
    });

    await newScore.save();
    console.log("High score created successfully");

    return res.status(201).json({ message: "High score created", score: newScore });

  } catch (err) {
    console.error("Error saving high score:", err);
    return res.status(500).json({ message: "Error saving high score", err });
  }
};

// ================= GET LEADERBOARD =================
exports.getScores = async (req, res) => {
  try {
    const scores = await TetrisScore.find()
      .sort({ score: -1 }) // Sort by descending score
      .limit(10); // Top 10 scores

    return res.status(200).json(scores);
  } catch (err) {
    console.error("Error fetching leaderboard:", err);
    return res.status(500).json({ message: "Error fetching leaderboard", err });
  }
};
