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
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6 relative overflow-hidden">
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,102,255,0.2),transparent_70%)] z-0"></div>
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#230933] via-[#430068] to-[#0866ff] animate-gradient mix-blend-overlay z-0"></div>

      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 rounded-full 
                   font-semibold text-black bg-gradient-to-r from-[#0866ff] to-[#00d4ff]
                   hover:shadow-[0_0_20px_#00d4ff] transition-all"
      >
        <FaArrowLeft /> Back
      </button>

      <div className="w-full max-w-5xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 mb-10 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-start md:justify-between">
          <div className="flex items-center space-x-4 mb-6 md:mb-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="User Avatar"
                className="w-20 h-20 rounded-full border-2 border-[#00d4ff] shadow-lg"
              />
            ) : (
              <FaUserCircle className="text-7xl text-[#00d4ff] drop-shadow-lg" />
            )}
            <div>
              <h2 className="text-3xl font-extrabold text-[#00d4ff]">{user.name}</h2>
              <p className="text-white/70">Arcade Challenger 🎮</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20 hover:shadow-[0_0_20px_#00d4ff] transition-all">
              <FaGamepad className="text-3xl mx-auto mb-2 text-[#00d4ff]" />
              <p className="text-lg font-bold">{user.totalGames}</p>
              <p className="text-white/70 text-sm">Games Played</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20 hover:shadow-[0_0_20px_#00d4ff] transition-all">
              <FaTrophy className="text-3xl mx-auto mb-2 text-yellow-400" />
              <p className="text-lg font-bold">{user.highestScores[0].score}</p>
              <p className="text-white/70 text-sm">Best Score</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 relative z-10">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:shadow-[0_0_10px_#00d4ff] transition-all">
          <h3 className="text-2xl font-bold mb-4 text-[#00d4ff] flex items-center gap-2">
            <FaTrophy /> Highest Scores
          </h3>
          <ul className="space-y-3">
            {user.highestScores.map((game, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-white/5 p-3 rounded-lg hover:shadow-[0_0_15px_#00d4ff] transition-all"
              >
                <span>{game.name}</span>
                <span className="font-bold">{game.score}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:shadow-[0_0_20px_#00d4ff] transition-all">
          <h3 className="text-2xl font-bold mb-4 text-[#00d4ff] flex items-center gap-2">
            <FaClock /> Recently Played
          </h3>
          <ul className="space-y-3">
            {user.recentGames.map((game, index) => (
              <li
                key={index}
                className="flex justify-between items-center bg-white/5 p-3 rounded-lg hover:shadow-[0_0_15px_#00d4ff] transition-all"
              >
                <span>{game.name}</span>
                <span className="text-sm text-white/70">{game.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background-size: 400% 400%;
            animation: gradientShift 15s ease infinite;
          }
          .bg-grid {
            background-image: linear-gradient(to right, #00d4ff 1px, transparent 1px),
                              linear-gradient(to bottom, #00d4ff 1px, transparent 1px);
            background-size: 40px 40px;
          }
        `}
      </style>
    </div>
  );
};

export default UserProfile;
