import React from "react";
import { Link } from "react-router-dom";
import RpsImg from "../assets/RockPaperSciThumb.png";

export default function RPSDesc() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12 font-sans relative">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,102,255,0.2),transparent_70%)] z-0"></div>
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#230933] via-[#430068] to-[#0866ff] animate-gradient mix-blend-overlay z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-6">
        <img
          src={RpsImg}
          alt="Rock Paper Scissors"
          className="w-full h-64 object-cover rounded-xl mb-6 border border-white/30 shadow-md"
        />
        <h1 className="text-4xl font-extrabold text-[#00d4ff] mb-4">Rock Paper Scissors vs Computer</h1>
        <p className="text-white/80 text-lg mb-6">
          A fast-paced game of chance and strategy. Choose your weapon and challenge the computer in this classic showdown. Will you outsmart the algorithm or fall to its randomness?
        </p>

        <h2 className="text-2xl font-bold text-[#00d4ff] mb-3">How to Play</h2>
        <ul className="list-disc list-inside text-white/70 space-y-2">
          <li>Choose Rock 🪨, Paper 📄, or Scissors ✂️.</li>
          <li>The computer makes a random choice instantly.</li>
          <li>Rock beats Scissors, Scissors beats Paper, Paper beats Rock.</li>
          <li>Win the round or try again to beat the streak!</li>
        </ul>

        <div className="mt-10 flex justify-center">
          <Link
            to="/rock-paper-scissors"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0866ff] to-[#00d4ff] hover:shadow-[0_0_20px_#00d4ff] text-white font-semibold transition"
          >
            ▶️ Play Now
          </Link>
        </div>
      </div>

      {/* Gradient Animation Keyframes */}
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