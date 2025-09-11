import React from "react";
import { Link } from "react-router-dom";
import { FiHome, FiUser, FiSettings } from "react-icons/fi";
import { GiGamepad } from "react-icons/gi";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

export default function MainPage() {
  const games = [
    {
      title: "🧩 Tetris",
      desc: "Arrange falling blocks to clear lines and score points.",
      color: "from-blue-500 to-indigo-600",
    },
    {
      title: "❌⭕ Tic Tac Toe",
      desc: "Play the classic 3x3 grid strategy game.",
      color: "from-pink-500 to-purple-600",
    },
    {
      title: "🃏 Memory Game",
      desc: "Test your memory by matching pairs of cards.",
      color: "from-green-500 to-emerald-600",
    },
    {
      title: "🔢 Number Guess",
      desc: "Guess the correct number in minimum attempts.",
      color: "from-yellow-500 to-amber-600",
    },
    {
      title: "🐍 Snake",
      desc: "Guide the snake, eat food, and avoid collisions.",
      color: "from-red-500 to-rose-600",
    },
    {
      title: "✊✋✌ RPS",
      desc: "Challenge the computer in Rock Paper Scissors.",
      color: "from-teal-500 to-cyan-600",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-950 via-purple-900 to-indigo-900 text-white relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/30 rounded-full blur-3xl animate-pulse"></div>

      {/* Navbar */}
      <nav className="bg-white/10 backdrop-blur-lg shadow-lg sticky top-0 z-50 border-b border-purple-500/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-yellow-300 drop-shadow-lg">
            🎮 Mini Arcade
          </h1>
          <ul className="flex gap-8 text-lg font-medium">
            <li>
              <Link
                to="/"
                className="flex items-center gap-2 hover:text-yellow-300 transition-all duration-300"
              >
                <FiHome /> Home
              </Link>
            </li>
            <li>
              <Link
                to="/games"
                className="flex items-center gap-2 hover:text-yellow-300 transition-all duration-300"
              >
                <GiGamepad /> Games
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className="flex items-center gap-2 hover:text-yellow-300 transition-all duration-300"
              >
                <FiUser /> Profile
              </Link>
            </li>
            <li>
              <Link
                to="/settings"
                className="flex items-center gap-2 hover:text-yellow-300 transition-all duration-300"
              >
                <FiSettings /> Settings
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-20 px-6 max-w-5xl mx-auto flex-grow relative">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl font-extrabold mb-6 drop-shadow-xl bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-500"
        >
          Welcome to the Ultimate Mini Arcade 🎉
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg leading-relaxed text-gray-200 mb-8"
        >
          Step into a world of retro fun and modern vibes. Play classics like
          Snake, Tetris, Tic Tac Toe, and more — all in one colorful arcade.
          Compete, relax, and relive the nostalgia ✨.
        </motion.p>
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/games"
            className="px-10 py-4 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 text-black font-bold text-xl shadow-lg hover:shadow-yellow-400/50 transition-transform"
          >
            🚀 Play Now
          </Link>
        </motion.div>
      </section>

      {/* Games Section */}
      <section className="px-6 pb-20 max-w-7xl mx-auto">
        <h3 className="text-4xl font-bold mb-12 text-center drop-shadow-md">
          🎲 Available Games
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {games.map((game, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, rotate: 1 }}
              whileTap={{ scale: 0.97 }}
              className={`bg-gradient-to-br ${game.color} p-6 rounded-2xl shadow-xl border border-white/20 transition-all duration-300`}
            >
              <h4 className="text-2xl font-semibold mb-3">{game.title}</h4>
              <p className="text-gray-100">{game.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/10 backdrop-blur-md mt-auto py-10 border-t border-purple-500/30">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* About */}
          <div>
            <h4 className="text-xl font-semibold mb-3 text-yellow-300">
              About
            </h4>
            <p className="text-gray-300 text-sm leading-relaxed">
              Mini Arcade is your pocket-sized fun zone 🎮. Play timeless games
              like Tetris, Snake, Tic Tac Toe, and more — all in one neon world!
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-semibold mb-3 text-yellow-300">
              Quick Links
            </h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-pink-400">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/games" className="hover:text-pink-400">
                  Games
                </Link>
              </li>
              <li>
                <Link to="/profile" className="hover:text-pink-400">
                  Profile
                </Link>
              </li>
              <li>
                <Link to="/settings" className="hover:text-pink-400">
                  Settings
                </Link>
              </li>
            </ul>
          </div>
          {/* Socials */}
          <div>
            <h4 className="text-xl font-semibold mb-3 text-yellow-300">
              Follow Us
            </h4>
            <div className="flex justify-center md:justify-start gap-6 text-2xl">
              <a
                href="#"
                className="hover:text-blue-400 transition-all"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href="#"
                className="hover:text-sky-400 transition-all"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="hover:text-pink-400 transition-all"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-gray-400 text-xs mt-8">
          © {new Date().getFullYear()} Mini Arcade. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
