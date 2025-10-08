const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

const authRoutes = require("./routes/authRoutes");
const tetrisRoutes = require("./routes/tetrisRoutes");
const numGuessRoutes = require("./routes/numGuessRoutes");
const memoryRoutes = require("./routes/memoryRoutes");
const snakeRoutes = require("./routes/snakeRoutes")
const leaderboardRoutes = require("./routes/LeaderBoardRoutes");
const userProfileRoutes = require("./routes/userProfileRoutes");


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/tetris", tetrisRoutes);
app.use("/api/highscores", numGuessRoutes);
app.use("/api/memory", memoryRoutes);
app.use("/api/snake", snakeRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/user", userProfileRoutes);


app.get("/", (req, res) => {
  res.send("Mini Arcade Backend is running!");
});


const mongoURL = `${process.env.DB_URL}${process.env.DB_NAME}?retryWrites=true&w=majority`;

mongoose.connect(mongoURL)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ MongoDB connection error:", err));
// mongoose.connect(mongoURL, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
//   .then(() => {
//     console.log("✅ MongoDB connected");
//     app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
//   })
//   .catch(err => console.error("❌ MongoDB connection error:", err));
