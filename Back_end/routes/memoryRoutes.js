const express = require("express");
const { getMemoryScores, addMemoryScore } = require("../controllers/memoryController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Public: get all scores
router.get("/", getMemoryScores);

// ✅ Protected: only logged-in users can add a score
router.post("/", authMiddleware, addMemoryScore);

module.exports = router;
