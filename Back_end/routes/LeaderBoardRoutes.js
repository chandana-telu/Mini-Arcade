// routes/leaderboardRoutes.js
const express = require("express");
const { getLeaderboard } = require("../controllers/LeaderBoardController");
const router = express.Router();

router.get("/:game", getLeaderboard);

module.exports = router;
