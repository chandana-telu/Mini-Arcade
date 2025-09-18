import React from "react";
import { useNavigate } from "react-router-dom";
import MemoryImg from "../assets/memory-thumbnail.png";
import NumGuessImg from "../assets/number-thumbnail.png";
import TetrisImg from "../assets/tetris-thumbnail.png";
import TicTacToeImg from "../assets/tictactoe-thumbnail.png";
import SnakeImg from "../assets/Snake-thumbnail.png";
import RpsImg from "../assets/RockPaperSciThumb.png";

const games = [
  { name: "Memory Game", description: "Flip the cards and match all pairs to win.", image: MemoryImg, route: "/game/memory-game" },
  { name: "Guess the Number", description: "Guess the hidden number in the fewest tries.", image: NumGuessImg, route: "/game/guess-the-number" },
  { name: "Tetris", description: "Arrange falling blocks to clear rows and score points.", image: TetrisImg, route: "/game/tetris" },
  { name: "Tic-Tac-Toe", description: "Classic Xs and Os. Play against a friend or AI.", image: TicTacToeImg, route: "/game/tic-tac-toe" },
  { name: "Snake", description: "Eat food, grow longer, and don’t crash into yourself!", image: SnakeImg, route: "/game/snake" },
  { name: "Rock Paper Scissors", description: "Play against AI and beat it with strategy!", image: RpsImg, route: "/game/rock-paper-scissors" },
];

export default function Game() {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token"); // remove JWT or auth token
    navigate("/login"); // redirect to login page
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white font-sans">
      {/* Top Navigation */}
      <header className="flex justify-between items-center px-8 py-4 bg-[#1a1a1a] border-b border-white/10">
        <h1 className="text-2xl font-bold text-[#00d4ff]">Arcade Planet</h1>
        <nav className="flex gap-6 text-white/80 font-medium">
          <button onClick={() => navigate("/Main")}>Home</button>
          <button onClick={() => navigate("/LeaderBoard")}>LeaderBoard</button>
          <button onClick={() => navigate("/UserProfile")}>DashBoard</button>
          <button
            onClick={handleLogout}
            className="text-white/80 hover:text-[#00d4ff] transition font-semibold"
          >
            Log Out
          </button>
        </nav>
      </header>

      {/* Game Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-6 py-16">
        {games.map((game, index) => (
          <div
            key={index}
            className="bg-[#1a1a1a] rounded-xl p-6 shadow-md hover:shadow-lg transition hover:-translate-y-1"
          >
            <img
              src={game.image}
              alt={game.name}
              className="w-28 h-28 object-contain mx-auto mb-4"
            />
            <h2 className="text-xl font-bold text-[#00d4ff] text-center mb-2">{game.name}</h2>
            <p className="text-white/70 text-sm text-center mb-4">{game.description}</p>
            <div className="flex justify-center">
              <button
                onClick={() => navigate(game.route)}
                className="px-6 py-2 rounded-full bg-[#00d4ff] text-black font-semibold hover:bg-[#00b3cc] transition"
              >
                Start Game 🚀
              </button>
            </div>
          </div>
        ))}
      </section>

      
    </div>
  );
}
