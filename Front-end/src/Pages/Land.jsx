import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useAnimation } from "framer-motion";
import Logo from "../assets/logo.png";

const LandingPage = () => {
  const navigate = useNavigate();
  const controls = useAnimation();

  const goToLogin = () => {
    navigate("/login");
  };

  const headingText = "YOUR ARCADE ADVENTURE AWAITS".split("");

  useEffect(() => {
    const animateHeading = async () => {
      while (true) {
        for (let i = 0; i < headingText.length; i++) {
          controls.start((index) =>
            index === i
              ? { opacity: 1, x: 0, transition: { duration: 0.2 } }
              : {}
          );
          await new Promise((res) => setTimeout(res, 150));
        }
        await new Promise((res) => setTimeout(res, 800));
        for (let i = headingText.length - 1; i >= 0; i--) {
          controls.start((index) =>
            index === i
              ? { opacity: 0, x: 20, transition: { duration: 0.2 } }
              : {}
          );
          await new Promise((res) => setTimeout(res, 150));
        }
        await new Promise((res) => setTimeout(res, 800));
      }
    };

    animateHeading();
  }, [controls, headingText.length]);

  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden bg-black text-white font-sans">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,102,255,0.2),transparent_70%)] z-0"></div>
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#230933] via-[#430068] to-[#0866ff] animate-gradient mix-blend-overlay z-0"></div>

      <nav className="relative z-10 flex items-center justify-between px-8 py-4 backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-lg mb-10">
        <div
          className="flex items-center space-x-3 cursor-pointer"
          onClick={goToLogin}
        >
          <img
            src={Logo}
            alt="Arcade Planet Logo"
            className="w-12 h-12 rounded-full border-2 border-white shadow-md"
          />
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide">
            ARCADE PLANET
          </h1>
        </div>

        {/* <div className="hidden md:flex space-x-8 text-lg font-semibold">
          {["Home", "Games"].map((link, idx) => (
            <button
              key={idx}
              onClick={goToLogin}
              className="text-white/80 hover:text-[#00d4ff] transition"
            >
              {link}
            </button>
          ))}
        </div> */}
      </nav>

      <header className="relative z-10 text-center px-4 sm:px-8 py-20">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#0866ff] via-[#00d4ff] to-[#430068] drop-shadow-lg flex justify-center flex-wrap">
          {headingText.map((char, index) => (
            <motion.span
              key={index}
              custom={index}
              initial={{ opacity: 0, x: -20 }}
              animate={controls}
              className="inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </h2>
        <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-3xl mx-auto">
          Play thrilling mini-games, challenge your friends, and rise to the
          top of the leaderboard. 🚀 Start your journey today!
        </p>
      </header>

      <div className="flex justify-center space-x-6 my-10 z-10 relative">
        <button
          onClick={goToLogin}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0866ff] to-[#00d4ff] hover:shadow-[0_0_20px_#00d4ff] text-white font-semibold transition"
        >
          Sign In
        </button>
        <button
          onClick={() => navigate("/register")}
          className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#430068] to-[#0866ff] hover:shadow-[0_0_20px_#00d4ff] text-white font-semibold transition"
        >
          Create Account
        </button>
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

export default LandingPage;
