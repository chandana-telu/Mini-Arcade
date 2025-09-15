import React from "react";
import { Link } from "react-router-dom";
import MemoryImg from "../assets/memory-thumbnail.png";
import MemoryGame from "./MemoryGame";

export default function MemoryDesc() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12 font-sans relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,102,255,0.2),transparent_70%)] z-0"></div>
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#230933] via-[#430068] to-[#0866ff] animate-gradient mix-blend-overlay z-0"></div>

      <div className="relative z-10 max-w-4xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-6">
        <img
          src={MemoryImg}
          alt="Memory Game"
          className="w-full h-64 object-cover rounded-xl mb-6 border border-white/30 shadow-md"
        />
        <h1 className="text-4xl font-extrabold text-[#00d4ff] mb-4">Memory Game</h1>
        <p className="text-white/80 text-lg mb-6">
          Train your brain by matching pairs of cards. Flip and remember their positions before time runs out. How many pairs can you match?
        </p>

        <h2 className="text-2xl font-bold text-[#00d4ff] mb-3">How to Play</h2>
        <ul className="list-disc list-inside text-white/70 space-y-2 mb-6">
          <li>Click on a card to flip it over.</li>
          <li>Try to remember the cards’ positions.</li>
          <li>Match two cards with the same image to clear them.</li>
          <li>Complete all pairs before time runs out!</li>
        </ul>

        <div className="mt-10 flex justify-center">
          <Link
            to="/Memory-game"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0866ff] to-[#00d4ff] hover:shadow-[0_0_20px_#00d4ff] text-white font-semibold transition"
          >
            ▶️ Play Now
          </Link>
        </div>
      </div>

      <style>{`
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
      `}</style>
    </div>
  );
}
