const express = require("express");
const router = express.Router();
const { getHighScores, addHighScore } = require("../controllers/numGuessController");

// GET top 10 high scores
router.get("/", getHighScores);

// POST new high score
router.post("/", addHighScore);

module.exports = router;
