import React, { useState, useEffect, useRef } from "react";

const Snake = () => {
  const canvasRef = useRef(null);
  const box = 20;
  const canvasSize = 400;

  const [snake, setSnake] = useState([{ x: 9 * box, y: 10 * box }]);
  const [direction, setDirection] = useState(null);
  const [food, setFood] = useState({
    x: Math.floor(Math.random() * (canvasSize / box)) * box,
    y: Math.floor(Math.random() * (canvasSize / box)) * box,
  });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(
    parseInt(localStorage.getItem("snakeHighScore")) || 0
  );

  const intervalRef = useRef(null);
  const gameOverRef = useRef(false); // ✅ flag to prevent multiple alerts

  // Arrow key controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft" && direction !== "RIGHT") setDirection("LEFT");
      if (e.key === "ArrowRight" && direction !== "LEFT") setDirection("RIGHT");
      if (e.key === "ArrowUp" && direction !== "DOWN") setDirection("UP");
      if (e.key === "ArrowDown" && direction !== "UP") setDirection("DOWN");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  // Game loop
  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    intervalRef.current = setInterval(() => {
      setSnake((prevSnake) => {
        if (!direction) return prevSnake;

        let newHead = { ...prevSnake[0] };
        if (direction === "LEFT") newHead.x -= box;
        if (direction === "RIGHT") newHead.x += box;
        if (direction === "UP") newHead.y -= box;
        if (direction === "DOWN") newHead.y += box;

        // Collision detection
        if (
          newHead.x < 0 ||
          newHead.y < 0 ||
          newHead.x >= canvasSize ||
          newHead.y >= canvasSize ||
          prevSnake.some((part) => part.x === newHead.x && part.y === newHead.y)
        ) {
          gameOver();
          return prevSnake;
        }

        let newSnake = [newHead, ...prevSnake];

        // Check if food eaten
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((prev) => prev + 1);
          setFood({
            x: Math.floor(Math.random() * (canvasSize / box)) * box,
            y: Math.floor(Math.random() * (canvasSize / box)) * box,
          });
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, 150);

    return () => clearInterval(intervalRef.current);
  }, [direction, food]);

  // Draw on canvas
  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    // clear canvas
    ctx.fillStyle = "#0b0c10";
    ctx.fillRect(0, 0, canvasSize, canvasSize);

    // draw snake
    snake.forEach((part, i) => {
      ctx.fillStyle = i === 0 ? "#39FF14" : "#00FFE0";
      ctx.shadowBlur = i === 0 ? 20 : 10;
      ctx.shadowColor = i === 0 ? "#39FF14" : "#00FFE0";
      ctx.fillRect(part.x, part.y, box, box);
    });
    ctx.shadowBlur = 0;

    // draw food
    ctx.fillStyle = "#FF073A";
    ctx.shadowBlur = 25;
    ctx.shadowColor = "#FF073A";
    ctx.fillRect(food.x, food.y, box, box);
    ctx.shadowBlur = 0;
  }, [snake, food]);

  const gameOver = () => {
    if (gameOverRef.current) return; // ✅ prevent multiple alerts
    gameOverRef.current = true;

    clearInterval(intervalRef.current);
    alert(`💀 Game Over! Your Score: ${score}`);
    if (score > highScore) {
      localStorage.setItem("snakeHighScore", score);
      setHighScore(score);
    }

    setSnake([{ x: 9 * box, y: 10 * box }]);
    setDirection(null);
    setScore(0);

    // allow future game overs
    setTimeout(() => {
      gameOverRef.current = false;
    }, 100);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-black via-purple-900 to-pink-900 font-extrabold text-white">
      <h1 className="text-6xl mb-6 animate-pulse text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 drop-shadow-lg">
        🐍 Neon Snake
      </h1>

      <div className="flex justify-between w-96 mb-4 p-4 bg-black bg-opacity-40 rounded-2xl shadow-lg border-2 border-purple-500">
        <p className="text-2xl text-green-400 animate-pulse">Score: {score}</p>
        <p className="text-2xl text-pink-400 animate-pulse">High Score: {highScore}</p>
      </div>

      <canvas
        ref={canvasRef}
        width={canvasSize}
        height={canvasSize}
        className="border-4 border-cyan-400 rounded-xl shadow-[0_0_50px_#00fff7] bg-black"
      />

      <p className="mt-6 text-gray-300 text-lg animate-pulse">
        Press Arrow Keys to Start Moving
      </p>
    </div>
  );
};

export default Snake;