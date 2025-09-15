import React from "react";
import { Link } from "react-router-dom";
import TetrisImg from "../assets/tetris-thumbnail.png";

export default function TetrisDesc() {
  return (
    <div className="min-h-screen bg-black text-white px-6 py-12 font-sans relative">
      {/* Background Layers */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(8,102,255,0.2),transparent_70%)] z-0"></div>
      <div className="absolute inset-0 bg-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#230933] via-[#430068] to-[#0866ff] animate-gradient mix-blend-overlay z-0"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-lg p-6">
        <img
          src={TetrisImg}
          alt="Tetris"
          className="w-full h-64 object-cover rounded-xl mb-6 border border-white/30 shadow-md"
        />
        <h1 className="text-4xl font-extrabold text-[#00d4ff] mb-4">Tetris</h1>
        <p className="text-white/80 text-lg mb-6">
          Stack the blocks and clear lines in this fast-paced puzzle challenge. Keep the grid neat while the blocks fall faster with each level!
        </p>

        <h2 className="text-2xl font-bold text-[#00d4ff] mb-3">How to Play</h2>
        <ul className="list-disc list-inside text-white/70 space-y-2 mb-6">
          <li>Move and rotate blocks to fit them into lines.</li>
          <li>Complete lines to clear them and earn points.</li>
          <li>The speed increases as you progress.</li>
          <li>Plan ahead to avoid filling the grid.</li>
        </ul>

        <h2 className="text-2xl font-bold text-[#00d4ff] mb-3">Game Controls</h2>
        <ul className="list-disc list-inside text-white/70 space-y-2 mb-6">
          <li><span className="font-semibold">Space button</span>: Fast drop the block.</li>
          <li><span className="font-semibold">Arrow Up</span>: Rotate the block.</li>
          <li><span className="font-semibold">Arrow Left</span>: Move the block left.</li>
          <li><span className="font-semibold">Arrow Right</span>: Move the block right.</li>
          <li><span className="font-semibold">Arrow Down</span>: Slow drop (still faster than normal drop rate).</li>
        </ul>

        <div className="mt-10 flex justify-center">
          <Link
            to="/Tetris"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#0866ff] to-[#00d4ff] hover:shadow-[0_0_20px_#00d4ff] text-white font-semibold transition"
          >
            Play Now
          </Link>
        </div>
      </div>

      {/* Gradient Animation Keyframes */}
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
