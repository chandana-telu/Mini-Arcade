import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import TetrisImg from "../assets/tetris-thumbnail.png";
import TicTacToeImg from "../assets/tictactoe-thumbnail.png";
import MemoryImg from "../assets/memory-thumbnail.png";
import NumGuessImg from "../assets/number-thumbnail.png";
import SnakeImg from "../assets/snake-thumbnail.png";
import RpsImg from "../assets/RockPaperSciThumb.png";
import Logo from "../assets/logo.png";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

export default function MainPage() {
  const navigate = useNavigate();

  const games = [
    { title: "Tetris", desc: "Stack the blocks, clear the lines!", img: TetrisImg },
    { title: "Tic Tac Toe", desc: "Outsmart, outplay, win the grid.", img: TicTacToeImg },
    { title: "Memory Game", desc: "Train your brain, match the pair!", img: MemoryImg },
    { title: "Guess the Number", desc: "Think fast – can you guess it?", img: NumGuessImg },
    { title: "Snake", desc: "Grow longer, dodge smarter", img: SnakeImg },
    { title: "Rock Paper Scissors", desc: "Challenge the computer in Rock Paper Scissors.", img: RpsImg },
  ];

  const title = "Welcome to Arcade Planet";
  const controls = useAnimation();
  const headingText = title.split("");

  useEffect(() => {
    const animateHeading = async () => {
      while (true) {
        for (let i = 0; i < headingText.length; i++) {
          controls.start((index) =>
            index === i ? { opacity: 1, y: 0, transition: { duration: 0.2 } } : {}
          );
          await new Promise((res) => setTimeout(res, 150));
        }
        await new Promise((res) => setTimeout(res, 800));
        for (let i = headingText.length - 1; i >= 0; i--) {
          controls.start((index) =>
            index === i ? { opacity: 0, y: 20, transition: { duration: 0.2 } } : {}
          );
          await new Promise((res) => setTimeout(res, 150));
        }
        await new Promise((res) => setTimeout(res, 800));
      }
    };
    animateHeading();
  }, [controls, headingText.length]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 2;
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + visibleCount) % games.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused, games.length]);

  const visibleGames = games.slice(currentIndex, currentIndex + visibleCount);
  if (visibleGames.length < visibleCount) {
    visibleGames.push(...games.slice(0, visibleCount - visibleGames.length));
  }

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token"); // remove JWT or auth token
    navigate("/login"); // redirect to login page
  };

  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden bg-black text-white font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,102,255,0.2),transparent_70%)] z-0"></div>
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#230933] via-[#430068] to-[#0866ff] animate-gradient mix-blend-overlay z-0"></div>

      <nav className="relative z-10 flex items-center justify-between px-8 py-4 backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-lg mb-10">
        <div className="flex items-center space-x-3 cursor-pointer">
          <img src={Logo} alt="Arcade Planet Logo" className="w-12 h-12 rounded-full border-2 border-white shadow-md" />
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide">ARCADE PLANET</h1>
        </div>
        <ul className="hidden md:flex space-x-8 text-lg font-semibold">
          <li><Link to="/Games" className="text-white/80 hover:text-[#00d4ff] transition">Games</Link></li>
          <li><Link to="/LeaderBoard" className="text-white/80 hover:text-[#00d4ff] transition">LeaderBoard</Link></li>
          <li><Link to="/UserProfile" className="text-white/80 hover:text-[#00d4ff] transition">Dashboard</Link></li>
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

      <section className="relative z-10 text-center px-4 sm:px-8 py-20">
        <h2 className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#0866ff] via-[#00d4ff] to-[#430068] drop-shadow-lg flex justify-center flex-wrap">
          {headingText.map((char, index) => (
            <motion.span
              key={index}
              custom={index}
              initial={{ opacity: 0, y: -20 }}
              animate={controls}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h2>
        <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-3xl mx-auto">
          Play thrilling mini-games, challenge your friends, and rise to the top of the leaderboard. 🚀 Start your journey today!
        </p>
        <div className="flex justify-center space-x-6 mt-10">
          <Link to="/games" className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0866ff] to-[#00d4ff] hover:shadow-[0_0_20px_#00d4ff] text-white font-semibold transition">
            🚀 Play Now
          </Link>
        </div>
      </section>

      <section className="relative z-10 px-4 sm:px-8 py-10 max-w-7xl mx-auto">
        <h3 className="text-3xl sm:text-4xl font-bold text-center mb-10 text-[#00d4ff]">FEATURED GAMES</h3>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="absolute top-1/2 left-[-40px] sm:left-[-60px] transform -translate-y-1/2 z-20">
            <button
              onClick={() =>
                setCurrentIndex((prev) =>
                  (prev - visibleCount + games.length) % games.length
                )
              }
              className="text-[#00d4ff] hover:text-white text-3xl transition"
              aria-label="Previous"
            >
              ❮
            </button>
          </div>
          <div className="absolute top-1/2 right-[-40px] sm:right-[-60px] transform -translate-y-1/2 z-20">
            <button
              onClick={() =>
                setCurrentIndex((prev) => (prev + visibleCount) % games.length)
              }
              className="text-[#00d4ff] hover:text-white text-3xl transition"
              aria-label="Next"
            >
              ❯
            </button>
          </div>

          <div className="flex justify-center gap-6 transition-all duration-500">
            {visibleGames.map((game, idx) => (
              <Link
                to={`/game/${game.title.toLowerCase().replace(/\s+/g, "-")}`}
                key={idx}
              >
                <motion.div
                  whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px #00d4ff" }}
                  whileTap={{ scale: 0.97 }}
                  className="w-[300px] sm:w-[360px] bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-md overflow-hidden cursor-pointer transition"
                >
                  <img src={game.img} alt={game.title} className="w-full h-56 object-cover" />
                  <div className="p-4">
                    <h4 className="text-xl font-bold text-[#00d4ff]">{game.title}</h4>
                    <p className="text-white/70 text-sm">{game.desc}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-10">
          <Link
            to="/games"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0866ff] to-[#00d4ff] hover:shadow-[0_0_20px_#00d4ff] text-white font-semibold transition"
          >
            🎮 More Games
          </Link>
        </div>
      </section>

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
              <li><Link to="/UserProfile" className="hover:text-[#00d4ff]">Profile</Link></li>
              {/* <li><Link to="/settings" className="hover:text-[#00d4ff]">Settings</Link></li> */}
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
}
