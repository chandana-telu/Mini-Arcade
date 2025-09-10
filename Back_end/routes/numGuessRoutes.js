import express from "express";
import { getHighScores, addHighScore } from "../controllers/numGuessController.js";

const router = express.Router();

router.get("/", getHighScores);
router.post("/", addHighScore);

export default router;
