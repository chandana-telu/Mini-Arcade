const express = require("express");
const { saveScore, getScores } = require("../controllers/memoryController");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/score", auth, saveScore);
router.get("/leaderboard", getScores);

module.exports = router;
