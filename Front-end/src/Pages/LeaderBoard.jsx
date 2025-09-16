import React, { useState, useEffect } from "react";
import api from "../api/axios"; // Axios instance
import { FaMedal } from "react-icons/fa";

const games = ["tetris", "memory", "numberguess", "snake"]; // your games
const gameLabels = {
  tetris: "Tetris",
  memory: "Memory Game",
  numberguess: "Number Guess",
  snake:"Snake"
};

const LeaderBoard = () => {
  const [selectedGame, setSelectedGame] = useState("tetris");
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/leaderboard/${selectedGame}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setScores(res.data);
      } catch (err) {
        console.error("Error fetching scores:", err);
      }
    };
    fetchScores();
  }, [selectedGame]);

  const getRankStyle = (index) => {
    if (index === 0) return "bg-yellow-500 text-black";
    if (index === 1) return "bg-gray-400 text-black";
    if (index === 2) return "bg-orange-500 text-black";
    return "bg-[#1a1a2e] text-white";
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col items-center p-6">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#0866ff] via-[#00d4ff] to-[#430068] mb-8 text-center">
        Leaderboard
      </h1>

      {/* Game Tabs */}
      <div className="flex space-x-4 mb-6">
        {games.map((game) => (
          <button
            key={game}
            onClick={() => setSelectedGame(game)}
            className={`px-5 py-2 rounded-2xl font-semibold transition ${
              selectedGame === game
                ? "bg-gradient-to-r from-[#0866ff] to-[#00d4ff] text-black shadow-lg"
                : "bg-[#1a1a2e] text-white hover:bg-gradient-to-r hover:from-[#0866ff] hover:to-[#00d4ff]"
            }`}
          >
            {gameLabels[game]}
          </button>
        ))}
      </div>

      {/* Scores Table */}
      <div className="w-full max-w-2xl bg-[#1a1a2e] rounded-xl p-4 shadow-lg border border-white/20">
        <table className="w-full table-auto border-collapse text-left">
          <thead>
            <tr className="border-b border-white/20">
              <th className="py-3 px-4 text-gray-400 uppercase text-sm">Rank</th>
              <th className="py-3 px-4 text-gray-400 uppercase text-sm">Player</th>
              <th className="py-3 px-4 text-gray-400 uppercase text-sm text-right">Score</th>
            </tr>
          </thead>
          <tbody>
            {scores.length > 0 ? (
              scores.map((score, index) => (
                <tr
                  key={score._id}
                  className={`border-b border-white/10 ${getRankStyle(index)} hover:opacity-90`}
                >
                  <td className="py-3 px-4 flex items-center gap-2 text-sm font-medium">
                    {index + 1}
                    {index < 3 && <FaMedal />}
                  </td>
                  <td className="py-3 px-4 text-sm flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                    {score.user}
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-right">
                    {score.score}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="py-4 text-center text-gray-500">
                  No scores available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaderBoard;
