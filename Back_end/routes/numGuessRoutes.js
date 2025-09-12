const express = require("express");
const router = express.Router();
const { getHighScores, addHighScore } = require("../controllers/numGuessController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/", getHighScores);

router.post("/", authMiddleware, addHighScore);

module.exports = router;
