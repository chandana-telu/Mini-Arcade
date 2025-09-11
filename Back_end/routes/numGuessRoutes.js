const express = require("express");
const router = express.Router();
const { getHighScores, addHighScore } = require("../controllers/numGuessController");
const authMiddleware = require("../middleware/authMiddleware");

// GET top 10 high scores (public)
router.get("/", getHighScores);

// POST new high score (protected)
router.post("/", authMiddleware, addHighScore);

module.exports = router;
