// controllers/userProfileController.js
const User = require("../model/User");
const TetrisScore = require("../model/tetrisScore");
const MemoryScore = require("../model/MemoryScore");
const NumberGuessScore = require("../model/numGuessScore");
const SnakeScore = require("../model/SnakeScore");

exports.getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const username = req.user.username;

    // Get user basic info
    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Fetch scores from all games using username
    const [tetrisScores, memoryScores, numberScores, snakeScores] = await Promise.all([
      TetrisScore.find({ username }).sort({ score: -1 }).limit(10),
      MemoryScore.find({ username }).sort({ score: -1 }).limit(10),
      NumberGuessScore.find({ username }).sort({ score: -1 }).limit(10),
      SnakeScore.find({ username }).sort({ score: -1 }).limit(10)
    ]);

    // Process all scores into a unified format
    const allScores = [
      ...tetrisScores.map(score => ({
        gameName: 'tetris',
        name: 'Tetris',
        score: score.score,
        date: score.createdAt || score.date
      })),
      ...memoryScores.map(score => ({
        gameName: 'memory',
        name: 'Memory Game', 
        score: score.score,
        date: score.createdAt || score.date
      })),
      ...numberScores.map(score => ({
        gameName: 'numberguess',
        name: 'Number Guess',
        score: score.score,
        date: score.createdAt || score.date
      })),
      ...snakeScores.map(score => ({
        gameName: 'snake',
        name: 'Snake Game',
        score: score.score,
        date: score.finishedAt || score.createdAt
      }))
    ];

    // Calculate statistics
    const totalGames = allScores.length;
    
    // Get highest score overall
    const highestScore = totalGames > 0 
      ? Math.max(...allScores.map(s => s.score))
      : 0;

    // Get top 5 highest scores across all games
    const highestScores = allScores
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    // Get recent games (last 5 played)
    const recentGames = allScores
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    // Calculate game-specific statistics
    const gameStats = {
      tetris: {
        totalGames: tetrisScores.length,
        highestScore: tetrisScores.length > 0 ? Math.max(...tetrisScores.map(s => s.score)) : 0,
        lastPlayed: tetrisScores.length > 0 ? tetrisScores[0].createdAt : null
      },
      memory: {
        totalGames: memoryScores.length,
        highestScore: memoryScores.length > 0 ? Math.max(...memoryScores.map(s => s.score)) : 0,
        lastPlayed: memoryScores.length > 0 ? memoryScores[0].createdAt : null
      },
      numberguess: {
        totalGames: numberScores.length,
        highestScore: numberScores.length > 0 ? Math.max(...numberScores.map(s => s.score)) : 0,
        lastPlayed: numberScores.length > 0 ? numberScores[0].createdAt : null
      },
      snake: {
        totalGames: snakeScores.length,
        highestScore: snakeScores.length > 0 ? Math.max(...snakeScores.map(s => s.score)) : 0,
        lastPlayed: snakeScores.length > 0 ? snakeScores[0].finishedAt : null
      }
    };

    // Prepare response
    const profileData = {
      id: user._id,
      username: user.username,
      email: user.email,
      joinedDate: user.createdAt,
      totalGames,
      highestScore,
      highestScores,
      recentGames,
      gameStats,
      overallRank: "Calculating...", // You can implement ranking logic later
      favoriteGame: getFavoriteGame(gameStats)
    };

    res.json(profileData);

  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ message: "Server error while fetching profile" });
  }
};

// Helper function to determine favorite game
function getFavoriteGame(gameStats) {
  const games = Object.entries(gameStats);
  if (games.length === 0) return "None";
  
  const favorite = games.reduce((prev, current) => 
    prev[1].totalGames > current[1].totalGames ? prev : current
  );
  
  return favorite[1].totalGames > 0 ? favorite[0] : "None";
}