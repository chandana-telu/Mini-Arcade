import React from "react";
import { FaGamepad, FaTrophy, FaClock, FaUserCircle, FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const UserProfile = ({ user }) => {
  const navigate = useNavigate();

  const avatarUrl =
    user.gender === "male"
      ? "https://cdn-icons-png.flaticon.com/512/2922/2922510.png" 
      : user.gender === "female"
      ? "https://cdn-icons-png.flaticon.com/512/2922/2922561.png"
      : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 text-gray-900 flex flex-col items-center p-6 relative">
      
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full 
                   font-semibold text-white bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400
                   shadow-lg hover:scale-105 hover:shadow-xl transition-all"
      >
        <FaArrowLeft /> Back
      </button>

      <div className="w-full max-w-5xl bg-gradient-to-r from-pink-200/70 via-purple-200/70 to-blue-200/70 
                      shadow-xl rounded-3xl p-8 mb-10 backdrop-blur-md">
        <div className="flex flex-col md:flex-row items-center md:items-start md:justify-between">
          <div className="flex items-center space-x-4 mb-6 md:mb-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="User Avatar"
                className="w-20 h-20 rounded-full border-4 border-pink-400 shadow-lg"
              />
            ) : (
              <FaUserCircle className="text-7xl text-blue-500 drop-shadow-lg" />
            )}
            <div>
              <h2 className="text-3xl font-extrabold text-blue-600">{user.name}</h2>
              <p className="text-purple-600">Arcade Challenger 🎮</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/60 rounded-xl p-4 text-center shadow-md backdrop-blur-sm">
              <FaGamepad className="text-3xl mx-auto mb-2 text-purple-500" />
              <p className="text-lg font-bold text-blue-600">{user.totalGames}</p>
              <p className="text-gray-700 text-sm">Games Played</p>
            </div>
            <div className="bg-white/60 rounded-xl p-4 text-center shadow-md backdrop-blur-sm">
              <FaTrophy className="text-3xl mx-auto mb-2 text-yellow-500" />
              <p className="text-lg font-bold text-blue-600">{user.highestScores[0].score}</p>
              <p className="text-gray-700 text-sm">Best Score</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold flex items-center gap-2 mb-4 text-blue-600">
            <FaTrophy className="text-yellow-500" /> Highest Scores
          </h3>
          <ul className="space-y-3">
            {user.highestScores.map((game, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gradient-to-r from-pink-100 to-purple-100 
                           p-3 rounded-lg hover:scale-105 transition-all"
              >
                <span className="font-medium text-gray-800">{game.name}</span>
                <span className="font-bold text-blue-600">{game.score}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold flex items-center gap-2 mb-4 text-blue-600">
            <FaClock className="text-green-500" /> Recently Played
          </h3>
          <ul className="space-y-3">
            {user.recentGames.map((game, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-gradient-to-r from-blue-100 to-purple-100 
                           p-3 rounded-lg hover:scale-105 transition-all"
              >
                <span className="text-gray-800">{game.name}</span>
                <span className="text-sm text-gray-600">{game.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
