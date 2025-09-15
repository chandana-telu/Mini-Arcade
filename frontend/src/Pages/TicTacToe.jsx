import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function App() {
  const navigate = useNavigate();
  const emptyBoard = Array(9).fill(null);
  const [board, setBoard] = useState(emptyBoard);
  const [isXTurn, setIsXTurn] = useState(true);
  const [scores, setScores] = useState({ X: 0, O: 0, Draws: 0 });
  const [popup, setPopup] = useState("");
  const [nextFirst, setNextFirst] = useState("X");
  const [aiThinking, setAiThinking] = useState(false);

  const winPatterns = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  const checkWinner = (brd) => {
    for (let [a, b, c] of winPatterns) {
      if (brd[a] && brd[a] === brd[b] && brd[a] === brd[c]) {
        return brd[a];
      }
    }
    return brd.every(Boolean) ? "Draw" : null;
  };

  const makeAIMove = (brd) => {
    for (let [a, b, c] of winPatterns) {
      const line = [brd[a], brd[b], brd[c]];
      if (line.filter((x) => x === "O").length === 2 && line.includes(null)) {
        return [a, b, c][line.indexOf(null)];
      }
    }
    for (let [a, b, c] of winPatterns) {
      const line = [brd[a], brd[b], brd[c]];
      if (line.filter((x) => x === "X").length === 2 && line.includes(null)) {
        return [a, b, c][line.indexOf(null)];
      }
    }
    if (!brd[4]) return 4;
    const empty = brd.map((v, i) => (v ? null : i)).filter((x) => x !== null);
    return empty[Math.floor(Math.random() * empty.length)];
  };

  const handleClick = (i) => {
    if (!isXTurn || board[i] || popup) return;
    const newBoard = [...board];
    newBoard[i] = "X";
    setBoard(newBoard);
    setIsXTurn(false);
  };

  useEffect(() => {
    const winner = checkWinner(board);

    if (winner) {
      if (winner === "Draw") {
        setPopup("😅🤝 It's a Draw! 🤝😅");
        setScores((s) => ({ ...s, Draws: s.Draws + 1 }));
      } else if (winner === "X") {
        setPopup("🎉🥳 You Win! 🎊✨");
        setScores((s) => ({ ...s, X: s.X + 1 }));
      } else {
        setPopup("🤖💀 AI Wins! 🔥🤖");
        setScores((s) => ({ ...s, O: s.O + 1 }));
      }
      return;
    }

    if (!isXTurn && !popup) {
      setAiThinking(true);
      const timer = setTimeout(() => {
        const move = makeAIMove(board);
        if (move !== undefined) {
          const newBoard = [...board];
          newBoard[move] = "O";
          setBoard(newBoard);
          setIsXTurn(true);
        }
        setAiThinking(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [board, isXTurn, popup]);

  const resetGame = () => {
    const starter = nextFirst === "X" ? "O" : "X";
    setNextFirst(starter);
    setBoard(emptyBoard);
    setIsXTurn(starter === "X");
    setPopup("");
    setAiThinking(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center 
      bg-gradient-to-br from-blue-100 via-pink-100 to-yellow-100 
      text-gray-800 p-6 relative">
      
      <button
        onClick={() => navigate("/Games")}
        className="absolute top-4 left-4 bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg shadow-md font-semibold transition transform hover:scale-105"
      >
        ← Back
      </button>

      <h1 className="text-5xl font-extrabold tracking-wider drop-shadow-lg mb-6 animate-bounce text-indigo-600">
        TIC TAC TOE
      </h1>

      <div className="flex items-center gap-4 text-lg font-semibold mb-4">
        <span className="text-red-500">You ❌</span>
        <span className="bg-gray-200 px-3 py-1 rounded-lg">VS</span>
        <span className="text-blue-500">AI ⭕</span>
      </div>

      {aiThinking && !popup && (
        <p className="mb-4 text-lg font-medium animate-pulse text-indigo-700">
          🤖 AI is thinking<span className="animate-ping">...</span>
        </p>
      )}

      <div className="grid grid-cols-3 gap-3 mb-6">
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            className={`w-24 h-24 rounded-xl text-4xl font-bold flex items-center justify-center 
              transition transform duration-300 shadow-lg
              ${cell === "X" ? "bg-red-400 text-white hover:bg-red-500 scale-110" : 
                cell === "O" ? "bg-blue-400 text-white hover:bg-blue-500 scale-110" : 
                "bg-white/70 hover:bg-white shadow-xl hover:scale-105"}`}
          >
            {cell}
          </button>
        ))}
      </div>

      <div className="flex gap-6 text-lg font-semibold mb-6">
        <span className="text-red-600">❌ Wins: {scores.X}</span>
        <span className="text-blue-600">⭕ Wins: {scores.O}</span>
        <span className="text-yellow-600">🤝 Draws: {scores.Draws}</span>
      </div>

      <button
        onClick={resetGame}
        className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-6 py-2 rounded-lg shadow-md hover:scale-105 transition mb-6"
      >
        🔄 Reset Game
      </button>

      {popup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50">
          <div className="bg-white text-gray-800 rounded-2xl shadow-2xl p-8 text-center animate-popup">
            <h2 className="text-3xl font-extrabold mb-4">{popup}</h2>
            <button
              className="bg-gradient-to-r from-green-400 to-blue-400 text-white px-6 py-2 rounded-lg shadow-md hover:scale-105 transition"
              onClick={resetGame}
            >
              🔄 Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
