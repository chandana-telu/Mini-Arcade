import React, { useState } from "react";
import axios from "axios";

export default function GuessNumber() {
  const maxAttempts = 5; // total attempts allowed
  const [playerName, setPlayerName] = useState("");
  const [nameEntered, setNameEntered] = useState(false);
  const [secretNumber, setSecretNumber] = useState(0);
  const [guess, setGuess] = useState("");
  const [message, setMessage] = useState("");
  const [attempts, setAttempts] = useState(maxAttempts);
  const [gameOver, setGameOver] = useState(false);
  const [hint, setHint] = useState("");
  const [score, setScore] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  const startGame = () => {
    if (!playerName.trim()) {
      alert("Please enter your name!");
      return;
    }
    setSecretNumber(Math.floor(Math.random() * 100) + 1);
    setNameEntered(true);
  };

  const saveScore = async (playerName, attemptsUsed) => {
    try {
      const res = await axios.post("http://localhost:5000/api/highscores", {
        name: playerName,
        attemptsUsed, // ✅ backend expects this
        finishedAt: new Date(),
      });

      console.log("Saved:", res.data);
      setScore(res.data.score);
      alert(`🎉 Score saved! Your Score: ${res.data.score}`);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save score. Check backend.");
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

      // ✅ Calculate attempts used correctly
      const attemptsUsed = maxAttempts - attempts + 1;
      saveScore(playerName, attemptsUsed);
    } else if (num < secretNumber) {
      setMessage("Too low!");
    } else {
      setMessage("Too high!");
    }

    setAttempts((prev) => prev - 1);

    if (num !== secretNumber) {
      setHint(secretNumber % 2 === 0 ? "Hint: Even" : "Hint: Odd");
    }

    if (attempts - 1 === 0 && num !== secretNumber) {
      setMessage(`❌ Game Over! The number was ${secretNumber}`);
      setGameOver(true);
      setScore(0);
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

  if (!nameEntered) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
        <h1 className="text-3xl font-bold mb-4">🎯 Welcome!</h1>
        <input
          type="text"
          placeholder="Enter your name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          className="border px-3 py-2 rounded mb-3"
        />
        <button
          onClick={startGame}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Start Game
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-4">🎯 Number Guessing Game</h1>
      <p className="mb-2">
        Player: <b>{playerName}</b>
      </p>
      <p className="mb-2">
        Guess the number between <b>1 - 100</b>
      </p>
      <p className="mb-2">Attempts left: {attempts}</p>

      <input
        type="number"
        value={guess}
        onChange={(e) => setGuess(e.target.value)}
        disabled={gameOver}
        className="border px-3 py-2 rounded mb-2"
      />
      <button
        onClick={handleGuess}
        disabled={gameOver}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-3"
      >
        Guess
      </button>

      <p className="text-lg font-semibold mb-2">{message}</p>
      {hint && <p className="text-gray-600 mb-2">{hint}</p>}

      {gameWon && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
          <div className="bg-white text-black p-6 rounded-2xl shadow-2xl text-center max-w-sm w-full">
            <h2 className="text-2xl font-bold mb-4">🎉 You Won!</h2>
            <p className="text-lg font-semibold">Score: {score}</p>
            <div className="mt-4 flex justify-center gap-3">
              <button
                onClick={resetGame}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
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
          className="bg-green-500 text-white px-4 py-2 rounded mt-3"
        >
          🔄 Play Again
        </button>
      )}
    </div>
  );
}
