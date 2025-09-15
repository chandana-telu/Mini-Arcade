import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function GuessNumber() {
  const navigate = useNavigate();
  const maxAttempts = 5;

  const [playerName, setPlayerName] = useState(localStorage.getItem("username") || "");
  const [secretNumber, setSecretNumber] = useState(() => {
    const name = localStorage.getItem("username");
    return name ? Math.floor(Math.random() * 100) + 1 : 1;
  });
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(maxAttempts);
  const [gameOver, setGameOver] = useState(false);
  const [hint, setHint] = useState("");
  const [oldscore, setOldScore] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    if (playerName) {
      setSecretNumber(Math.floor(Math.random() * 100) + 1);
    }
  }, [playerName]);

  const saveScore = async (attemptsUsed) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("❌ No token found! Please login first.");
        return;
      }

      const res = await axios.post(
        "http://localhost:5000/api/highscores",
        {
          name: playerName,
          attemptsUsed,
          finishedAt: new Date(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOldScore(res.data.score);
      alert(`🎉 Score saved! Your High Score: ${res.data.score}`);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save score. Check backend or token.");
    }
  };

  const handleGuess = () => {
    if (gameOver) return;

    const num = parseInt(guess);
    if (isNaN(num) || num < 1 || num > 100) {
      setMessage("⚠️ Enter a valid number between 1-100!");
      setGuess("");
      return;
    }

    if (num === secretNumber) {
      setGameOver(true);
      setGameWon(true);
      setMessage("🎉 Correct! You win!");
      const attemptsUsed = maxAttempts - attempts + 1;
      saveScore(attemptsUsed);
    } else if (num < secretNumber) {
      setMessage("📉 Too low!");
    } else {
      setMessage("📈 Too high!");
    }

    setAttempts((prev) => prev - 1);

    if (num !== secretNumber) {
      setHint(secretNumber % 2 === 0 ? "Hint: Even" : "Hint: Odd");
    }

    if (attempts - 1 === 0 && num !== secretNumber) {
      setMessage(`❌ Game Over! The number was ${secretNumber}`);
      setGameOver(true);
      setOldScore(0);
    }

    setGuess("");
  };

  const resetGame = () => {
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
    setGuess("");
    setMessage("");
    setAttempts(maxAttempts);
    setGameOver(false);
    setHint("");
    setGameWon(false);
    setScore(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-teal-200 via-teal-200 to-teal-200 p-4 relative">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 left-4 px-4 py-2 rounded-lg bg-gray-300 hover:bg-gray-400 transition shadow-md"
      >
        ← Back
      </button>

      <div className="bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-8 w-full max-w-md text-center">
        <h1
          className="text-3xl font-bold mb-4"
          style={{ color: "#10B981" }}
        >
          Number Guessing Game
        </h1>
        <p className="mb-2 text-gray-700">
          Player: <b>{playerName}</b>
        </p>
        <p className="mb-2 text-gray-600">
          Guess the number between <b>1 - 100</b>
        </p>
        <p className="mb-4 text-gray-700">
          Attempts left:{" "}
          <span className="font-bold" style={{ color: "#058b39ff" }}>
            {attempts}
          </span>
        </p>

        <input
          type="number"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          disabled={gameOver}
          className="border border-gray-300 px-3 py-2 rounded-lg w-full mb-3 focus:outline-none focus:ring-2 focus:ring-[#47e6c1]"
        />

        <button
          onClick={handleGuess}
          disabled={gameOver}
          className="text-white px-5 py-2 rounded-lg shadow-md w-full transition mb-2"
          style={{
            backgroundColor: "#47e6c1",
            transition: "all 0.2s ease",
          }}
        >
          🔍 Guess
        </button>

        <button
          onClick={resetGame}
          className="text-white px-5 py-2 rounded-lg shadow-md w-full transition"
          style={{ backgroundColor: "#10B981", transition: "all 0.2s ease" }}
        >
          🔄 Reset Game
        </button>

        <p className="text-lg font-semibold mt-4 text-gray-800">{message}</p>
        {hint && <p className="text-gray-500 mt-2 italic">{hint}</p>}

        {gameWon && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
            <div className="bg-white text-black p-6 rounded-2xl shadow-2xl text-center max-w-sm w-full">
              <h2
                className="text-2xl font-bold mb-4"
                style={{ color: "#47e6c1" }}
              >
                🎉 You Won!
              </h2>
              <p className="text-lg font-semibold">Score: {oldscore}</p>
              <div className="mt-4 flex justify-center gap-3">
                <button
                  onClick={resetGame}
                  className="px-4 py-2 text-white rounded-lg"
                  style={{ backgroundColor: "#47e6c1" }}
                >
                  Play Again
                </button>
              </div>
            </div>
          </div>
        )}

        {gameOver && !gameWon && (
          <button
            onClick={resetGame}
            className="text-white px-4 py-2 rounded-lg mt-4 w-full transition"
            style={{ backgroundColor: "#47e6c1" }}
          >
            🔄 Play Again
          </button>
        )}
      </div>
    </div>
  );
}
