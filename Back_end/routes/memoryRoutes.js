import express from "express";
import { getMemoryScores, addMemoryScore } from "../controllers/memoryController.js";

const router = express.Router();

router.get("/", getMemoryScores);
router.post("/", addMemoryScore);

export default router;
