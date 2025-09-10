const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();



const authRoutes = require("./routes/authRoutes");
const tetrisRoutes = require("./routes/tetrisRoutes");
// const ticTacToeRoutes = require("./routes/ticTacToeRoutes");
// const memoryRoutes = require("./routes/memoryRoutes");



const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tetris", tetrisRoutes);
// app.use("/api/tictactoe", ticTacToeRoutes);
// app.use("/api/memory", memoryRoutes);

app.get("/", (req, res) => {
  res.send("🎮 Mini Arcade Backend is running!");
});

// MongoDB connection
mongoose.connect(`${process.env.DB_URL}${process.env.DB_NAME}`)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT || 5002, () =>
      console.log(`🚀 Server running on port ${process.env.PORT || 5002}`)
    );
  })
  .catch(err => console.error(err));
