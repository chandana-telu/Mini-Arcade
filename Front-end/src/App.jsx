import { BrowserRouter, Routes, Route } from "react-router-dom";

// Existing Pages
import MemoryGame from "./Pages/MemoryGame";
import LandingPage from "./Pages/Land";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import MainPage from "./Pages/MainPage";
import TicTacToe from "./Pages/TicTacToe";
import RockPaper from "./Pages/RockPaper";
import NumberGuess from "./Pages/NumberGuess";
import Games from "./Pages/Games";
import Snake from "./Pages/Snake";
import Tetris from "./tetris/Tetris";
import UserProfile from "./Pages/UserProfile";

// ✅ Description Pages
import TetrisDesc from "./Pages/TetrisDesc";
import TicTacToeDesc from "./Pages/TicTacToeDesc";
import MemoryDesc from "./Pages/MemoryDesc";
import NumberGuessDesc from "./Pages/NumberGuessDesc";
import SnakeDesc from "./Pages/SnakeDesc";
import RPSDesc from "./Pages/RPSDesc";
import LeaderBoard from "./Pages/LeaderBoard";

export default function App() {
  const userData = {
    name: "User A@#",
    totalGames: 25,
    highestScores: [
      { name: "Memory Game", score: 1200 },
      { name: "Snake & Ladder", score: 980 },
      { name: "Puzzle Quest", score: 860 },
    ],
    recentGames: [
      { name: "Memory Game", date: "2025-09-09" },
      { name: "Snake & Ladder", date: "2025-09-08" },
      { name: "Puzzle Quest", date: "2025-09-07" },
    ],
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Main" element={<MainPage />} />
        <Route path="/LeaderBoard" element={<LeaderBoard />} />
        
        {/* Actual game play routes */}
        <Route path="/MemoryGame" element={<MemoryGame />} />
        <Route path="/TicTacToe" element={<TicTacToe />} />
        <Route path="/RockPaper" element={<RockPaper />} />
        <Route path="/NumberGame" element={<NumberGuess />} />
        <Route path="/Games" element={<Games />} />
        <Route path="/Snake" element={<Snake />} />
        <Route path="/Tetris" element={<Tetris />} />

        {/* ✅ Description pages */}
        <Route path="/game/tetris" element={<TetrisDesc />} />
        <Route path="/game/tic-tac-toe" element={<TicTacToeDesc />} />
        <Route path="/game/memory-game" element={<MemoryDesc />} />
        <Route path="/game/guess-the-number" element={<NumberGuessDesc />} />
        <Route path="/game/snake" element={<SnakeDesc />} />
        <Route path="/game/rock-paper-scissors" element={<RPSDesc />} />
        <Route path="/UserProfile" element={<UserProfile />} />

        {/* User profile */}
        <Route path="/UserProfile" element={<UserProfile user={userData} />} />
      </Routes>
    </BrowserRouter>
  );
}
