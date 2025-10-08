import React, { useState, useEffect } from "react";
import { FaGamepad, FaTrophy, FaClock, FaUserCircle, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

const UserProfile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get("/user/profile");
      setUser(response.data);
    } catch (err) {
      console.error("Error fetching user profile:", err);
      if (err.response?.status === 401) {
        setError("Please login to view your profile");
        navigate("/login");
      } else {
        setError("Failed to load user profile. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getGameDisplayName = (gameName) => {
    const gameNames = {
      tetris: "Tetris",
      memory: "Memory Game",
      numberguess: "Number Guess",
      snake: "Snake Game"
    };
    return gameNames[gameName] || gameName;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#00d4ff] mx-auto mb-4"></div>
          <p className="text-xl">Loading your gaming profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-red-400 mb-4">{error}</p>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-2 bg-gradient-to-r from-[#0866ff] to-[#00d4ff] text-black rounded-lg font-semibold hover:shadow-[0_0_20px_#00d4ff] transition-all"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl mb-4">No user data found</p>
          <button
            onClick={() => navigate("/login")}
            className="px-6 py-2 bg-gradient-to-r from-[#0866ff] to-[#00d4ff] text-black rounded-lg font-semibold hover:shadow-[0_0_20px_#00d4ff] transition-all"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden bg-black text-white font-sans">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,102,255,0.2),transparent_70%)] z-0"></div>
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#230933] via-[#430068] to-[#0866ff] animate-gradient mix-blend-overlay z-0"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-4 backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-lg mb-10 mx-4">
        <div className="flex items-center space-x-3 cursor-pointer">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide">ARCADE PLANET</h1>
        </div>
        <ul className="hidden md:flex space-x-8 text-lg font-semibold">
          <li><Link to="/" className="text-white/80 hover:text-[#00d4ff] transition">Home</Link></li>
          <li><Link to="/Games" className="text-white/80 hover:text-[#00d4ff] transition">Games</Link></li>
          <li><Link to="/LeaderBoard" className="text-white/80 hover:text-[#00d4ff] transition">LeaderBoard</Link></li>
          <li>
            <button
              onClick={handleLogout}
              className="text-white/80 hover:text-[#00d4ff] transition font-semibold"
            >
              Log Out
            </button>
          </li>
        </ul>
      </nav>

      <div className="relative z-10 flex-1 px-4 sm:px-8 py-6">
        {/* Main Profile Card */}
        <div className="w-full max-w-5xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 mb-10">
          <div className="flex flex-col md:flex-row items-center md:items-start md:justify-between">
            <div className="flex items-center space-x-4 mb-6 md:mb-0">
              <FaUserCircle className="text-7xl text-[#00d4ff] drop-shadow-lg" />
              <div>
                <h2 className="text-3xl font-extrabold text-[#00d4ff]">{user.username}</h2>
                <p className="text-white/70">Arcade Challenger 🎮</p>
                <p className="text-white/60 text-sm mt-1">{user.email}</p>
                <p className="text-white/50 text-xs mt-1">
                  Joined {formatDate(user.joinedDate)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20 hover:shadow-[0_0_20px_#00d4ff] transition-all">
                <FaGamepad className="text-2xl mx-auto mb-2 text-[#00d4ff]" />
                <p className="text-lg font-bold">{user.totalGames}</p>
                <p className="text-white/70 text-xs">Total Games</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20 hover:shadow-[0_0_20px_#00d4ff] transition-all">
                <FaTrophy className="text-2xl mx-auto mb-2 text-yellow-400" />
                <p className="text-lg font-bold">{user.highestScore}</p>
                <p className="text-white/70 text-xs">Best Score</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20 hover:shadow-[0_0_20px_#00d4ff] transition-all">
                <FaTrophy className="text-2xl mx-auto mb-2 text-purple-400" />
                <p className="text-lg font-bold capitalize">{user.favoriteGame}</p>
                <p className="text-white/70 text-xs">Favorite Game</p>
              </div>
              {/* <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20 hover:shadow-[0_0_20px_#00d4ff] transition-all">
                <FaClock className="text-2xl mx-auto mb-2 text-green-400" />
                <p className="text-lg font-bold">{Object.keys(user.gameStats).length}</p>
                <p className="text-white/70 text-xs">Games Played</p>
              </div> */}
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Highest Scores */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:shadow-[0_0_10px_#00d4ff] transition-all">
            <h3 className="text-2xl font-bold mb-4 text-[#00d4ff] flex items-center gap-2">
              <FaTrophy /> Highest Scores
            </h3>
            <ul className="space-y-3">
              {user.highestScores.length > 0 ? (
                user.highestScores.map((game, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-white/5 p-3 rounded-lg hover:shadow-[0_0_15px_#00d4ff] transition-all"
                  >
                    <span className="capitalize">{getGameDisplayName(game.gameName)}</span>
                    <span className="font-bold text-yellow-400">{game.score}</span>
                  </li>
                ))
              ) : (
                <li className="text-center text-white/60 py-4">No scores yet. Start playing games!</li>
              )}
            </ul>
          </div>

          {/* Recently Played */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:shadow-[0_0_20px_#00d4ff] transition-all">
            <h3 className="text-2xl font-bold mb-4 text-[#00d4ff] flex items-center gap-2">
              <FaClock /> Recently Played
            </h3>
            <ul className="space-y-3">
              {user.recentGames.length > 0 ? (
                user.recentGames.map((game, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center bg-white/5 p-3 rounded-lg hover:shadow-[0_0_15px_#00d4ff] transition-all"
                  >
                    <span className="capitalize">{getGameDisplayName(game.gameName)}</span>
                    <span className="text-sm text-white/70">{formatDate(game.date)}</span>
                  </li>
                ))
              ) : (
                <li className="text-center text-white/60 py-4">No recent games</li>
              )}
            </ul>
          </div>
        </div>

        {/* Game Specific Stats */}
        <div className="w-full max-w-5xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 mb-10">
          <h3 className="text-2xl font-bold mb-6 text-[#00d4ff]">Game Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(user.gameStats).map(([gameName, stats]) => (
              <div key={gameName} className="bg-white/5 rounded-xl p-4 text-center hover:shadow-[0_0_10px_#00d4ff] transition-all">
                <h4 className="font-bold text-lg capitalize mb-2 text-[#00d4ff]">
                  {getGameDisplayName(gameName)}
                </h4>
                <p className="text-sm text-white/70">Games: {stats.totalGames}</p>
                <p className="text-sm text-white/70">Best: {stats.highestScore}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 bg-white/10 backdrop-blur-lg mt-auto py-10 border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h4 className="text-xl font-semibold mb-3 text-[#00d4ff]">About</h4>
            <p className="text-white/70 text-sm leading-relaxed">
              Arcade Planet is your portal to endless fun 🎮. Play classics like Tetris, Snake, Tic Tac Toe, and more — all in one neon arcade world!
            </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-3 text-[#00d4ff]">Quick Links</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><Link to="/" className="hover:text-[#00d4ff]">Home</Link></li>
              <li><Link to="/games" className="hover:text-[#00d4ff]">Games</Link></li>
              <li><Link to="/UserProfile" className="hover:text-[#00d4ff]">DashBoard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-3 text-[#00d4ff]">Follow Us</h4>
            <div className="flex justify-center md:justify-start gap-6 text-2xl">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-all" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://twitter.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-all" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="hover:text-[#00d4ff] transition-all" aria-label="Instagram">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-white/60 text-xs mt-8">© {new Date().getFullYear()} Arcade Planet. All rights reserved.</div>
      </footer>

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