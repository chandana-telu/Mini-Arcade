import React, { useState, useEffect, useRef } from "react";

const Snake = () => {
  const canvasRef = useRef(null);
  const [snake, setSnake] = useState([{ x: 9 * 20, y: 10 * 20 }]);
  const [direction, setDirection] = useState({x : 0, y : 0})
  const [food, setFood] = useState({
    x: Math.floor(Math.random() * 20) * 20,
    y: Math.floor(Math.random() * 20) * 20,
  });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(
    parseInt(localStorage.getItem("snakeHighScore")) || 0
  );

  const box = 20;
  const canvasSize = 400;

  // Arrow key controls
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft" && direction !== "RIGHT") setDirection("LEFT");
      if (event.key === "ArrowUp" && direction !== "DOWN") setDirection("UP");
      if (event.key === "ArrowRight" && direction !== "LEFT") setDirection("RIGHT");
      if (event.key === "ArrowDown" && direction !== "UP") setDirection("DOWN");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction]);

  // Game loop
  useEffect(() => {
    const context = canvasRef.current.getContext("2d");
    const gameInterval = setInterval(() => {
      draw(context);
    }, 150);
    return () => clearInterval(gameInterval);
  }, [snake, direction, food]);

  const draw = (ctx) => {
  ctx.fillStyle = "#0b0c10";
  ctx.fillRect(0, 0, canvasSize, canvasSize);

  snake.forEach((part, i) => {
    ctx.fillStyle = i === 0 ? "#39FF14" : "#00FFE0";
    ctx.shadowBlur = i === 0 ? 20 : 10;
    ctx.shadowColor = i === 0 ? "#39FF14" : "#00FFE0";
    ctx.fillRect(part.x, part.y, box, box);
  });
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#FF073A";
  ctx.shadowBlur = 25;
  ctx.shadowColor = "#FF073A";
  ctx.fillRect(food.x, food.y, box, box);
  ctx.shadowBlur = 0;

  // Compute next head position
  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  const newHead = { x: snakeX, y: snakeY };

  // **Check collision first**
  if (
    snakeX < 0 ||
    snakeY < 0 ||
    snakeX >= canvasSize ||
    snakeY >= canvasSize ||
    collision(newHead, snake)
  ) {
    gameOver();
    return;
  }

  let newSnake = [...snake];

  // Check if food eaten
  if (snakeX === food.x && snakeY === food.y) {
    setScore(score + 1);
    setFood({
      x: Math.floor(Math.random() * (canvasSize / box)) * box,
      y: Math.floor(Math.random() * (canvasSize / box)) * box,
    });
  } else {
    newSnake.pop();
  }

  newSnake.unshift(newHead);
  setSnake(newSnake);
};


  const collision = (head, arr) =>
    arr.some((part) => part.x === head.x && part.y === head.y);

  const gameOver = () => {
    alert(`💀 Game Over! Your Score: ${score}`);
    if (score > highScore) {
      localStorage.setItem("snakeHighScore", score);
      setHighScore(score);
    }
    setSnake([{ x: 9 * 20, y: 10 * 20 }]);
    setDirection("RIGHT");
    setScore(0);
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
        Use Arrow Keys to Move the Snake
      </p>
    </div>
  );
};

export default Snake;
