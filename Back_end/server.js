// server.js
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Import routes
const authRoutes = require("./routes/authRoutes");
const tetrisRoutes = require("./routes/tetrisRoutes");
const numGuessRoutes = require("./routes/numGuessRoutes");
const memoryRoutes = require("./routes/memoryRoutes");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tetris", tetrisRoutes);
app.use("/api/highscores", numGuessRoutes);
app.use("/api/memory", memoryRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Mini Arcade Backend (with Number Guessing) is running!");
});

// Connect to MongoDB
const mongoURL = `${process.env.DB_URL}${process.env.DB_NAME}?retryWrites=true&w=majority`;

mongoose.connect(mongoURL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));
