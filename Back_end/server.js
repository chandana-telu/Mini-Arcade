import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import authRoutes from "./routes/authRoutes.js";
import tetrisRoutes from "./routes/tetrisRoutes.js";
import numGuessRoute from "./routes/numGuessRoutes.js";
// import ticTacToeRoutes from "./routes/ticTacToeRoutes.js";
import memoryRoutes from "./routes/memoryRoutes.js";

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const tetrisRoutes = require("./routes/tetrisRoutes");
const ticTacToeRoutes = require("./routes/ticTacToeRoutes");
const memoryRoutes = require("./routes/memoryRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tetris", tetrisRoutes);
// app.use("/api/tictactoe", ticTacToeRoutes);
// app.use("/api/memory", memoryRoutes);

app.get("/", (req, res) => {
  res.send("Mini Arcade Backend (with Number Guessing) is running!");
});

mongoose.connect(process.env.DB_URL || process.env.DB_NAME, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () =>
      console.log(`Server running on port ${PORT}`)
    );
  })
  .catch((err) => console.error(err));
