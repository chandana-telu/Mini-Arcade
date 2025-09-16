import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { FaMedal } from "react-icons/fa";

const games = ["tetris", "memory", "numberguess", "snake"];
const gameLabels = {
  tetris: "Tetris",
  memory: "Memory Game",
  numberguess: "Number Guess",
  snake: "Snake"
};

const LeaderBoard = () => {
  const [selectedGame, setSelectedGame] = useState("tetris");
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        setLoading(true);
        setError(null);
        const token = localStorage.getItem("token");
        const res = await api.get(`/leaderboard/${selectedGame}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setScores(res.data);
      } catch (err) {
        console.error("Error fetching scores:", err);
        setError("Failed to load leaderboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchScores();
  }, [selectedGame]);

  const getRankStyle = (index) => {
    if (index === 0) return "bg-gradient-to-r from-yellow-600 to-yellow-400 text-black";
    if (index === 1) return "bg-gradient-to-r from-gray-500 to-gray-300 text-black";
    if (index === 2) return "bg-gradient-to-r from-orange-600 to-orange-400 text-black";
    return "bg-[#1a1a2e] text-white hover:bg-gray-700";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black to-gray-900 text-white font-sans flex flex-col items-center p-6">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-teal-400 to-purple-600 mb-8 text-center mt-6">
        Game Leaderboards
      </h1>

      {/* Game Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {games.map((game) => (
          <button
            key={game}
            onClick={() => setSelectedGame(game)}
            className={`px-5 py-3 rounded-xl font-bold transition-all duration-300 ${
              selectedGame === game
                ? "bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-lg scale-105"
                : "bg-gray-800 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {gameLabels[game]}
          </button>
        ))}
      </div>

      {/* Scores Table */}
      <div className="w-full max-w-2xl bg-gray-800 bg-opacity-50 rounded-xl p-6 shadow-2xl border border-gray-700 backdrop-blur-sm">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">
            {gameLabels[selectedGame]} Leaderboard
          </h2>
          <span className="bg-blue-900 text-blue-200 py-1 px-3 rounded-full text-sm">
            Top Players
          </span>
        </div>
        
        {loading ? (
          <div className="py-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            <p className="mt-4 text-gray-400">Loading leaderboard data...</p>
          </div>
        ) : error ? (
          <div className="py-8 text-center text-red-400">
            <p>{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-blue-700 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full table-auto border-collapse">
              <thead>
                <tr className="border-b border-gray-600">
                  <th className="py-4 px-4 text-gray-400 uppercase text-sm font-semibold text-center w-20">Rank</th>
                  <th className="py-4 px-4 text-gray-400 uppercase text-sm font-semibold text-left">Player</th>
                  <th className="py-4 px-4 text-gray-400 uppercase text-sm font-semibold text-right w-32">Score</th>
                </tr>
              </thead>
              <tbody>
                {scores.length > 0 ? (
                  scores.map((score, index) => (
                    <tr
                      key={score._id}
                      className={`border-b border-gray-700 transition-colors ${getRankStyle(index)}`}
                    >
                      <td className="py-4 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <span className="font-bold">{index + 1}</span>
                          {index < 3 && <FaMedal className={index === 0 ? "text-yellow-400" : index === 1 ? "text-gray-400" : "text-orange-400"} />}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-teal-500 rounded-full flex items-center justify-center font-bold">
                            {score.username?.charAt(0) || 'U'}
                          </div>
                          <span className="font-medium">{score.username || 'Unknown'}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="font-bold text-lg bg-gradient-to-r from-blue-400 to-teal-300 text-transparent bg-clip-text">
                          {score.score?.toLocaleString() || '0'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" className="py-8 text-center text-gray-500">
                      No scores available for this game yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      <div className="mt-8 text-gray-500 text-sm text-center">
        <p>Leaderboard updates regularly • Your best score is automatically submitted</p>
      </div>
    </div>
  );
};

export default LeaderBoard;