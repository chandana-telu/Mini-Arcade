const express = require("express");
const router = express.Router();
const {getTopScores, createScore} = require("../controllers/snakeController");
const authMiddleware = require("../middleware/authMiddleware");


router.get("/",getTopScores);

router.post("/", authMiddleware, createScore);


module.exports = router;