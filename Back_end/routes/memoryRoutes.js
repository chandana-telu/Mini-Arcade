const express = require("express");
const { getMemoryScores, addMemoryScore } = require("../controllers/memoryController");
const router = express.Router();

router.get("/", getMemoryScores);
router.post("/", addMemoryScore);

module.exports = router; // ✅ must export router
