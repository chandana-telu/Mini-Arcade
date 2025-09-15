import "./TetrisLogic.css";

import Board from "./Board";
import GameController from "./GameController";
import GameStats from "./GameStats";
import Previews from "./Previews";

import { useBoard } from "../hooks/useBoard";
import { useGameStats } from "../hooks/useGameStats";
import { usePlayer } from "../hooks/usePlayer";

import { useEffect, useState } from "react";
import api from "../../api/axios"; // Axios instance with interceptor

const TetrisLogic = ({ rows, columns, setGameOver }) => {
  const [gameStats, setGameStats, addLinesCleared] = useGameStats();
  const [player, setPlayer, resetPlayer] = usePlayer();
  const [board, setBoard] = useBoard({
    rows,
    columns,
    player,
    resetPlayer,
    addLinesCleared,
  });

  const [highScore, setHighScore] = useState(0);

  // ---------------- FETCH HIGH SCORE ----------------
  useEffect(() => {
    const fetchHighScore = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        console.warn("No token found, skipping high score fetch.");
        return;
      }

      try {
        const res = await api.get("/tetris/highscore"); // token auto-added via interceptor
        if (res.data.length > 0) {
          const fetchedHighScore = res.data[0].score;
          setHighScore(fetchedHighScore);
          setGameStats(prev => ({ ...prev, highscore: fetchedHighScore }));
        }
      } catch (err) {
        console.error("Error fetching high score:", err);
        if (err.response?.status === 401) {
          alert("Session expired. Please login again.");
          localStorage.removeItem("token");
          window.location.href = "/login";
        }
      }
    };

    fetchHighScore();
  }, []);

  // ---------------- SAVE SCORE ----------------
  const saveScore = async (score) => {
    const token = localStorage.getItem("token");
    if (!token) {
      console.warn("No token found, cannot save score.");
      alert("You must be logged in to save your score!");
      return;
    }

    try {
      console.log("Saving score to backend:", score);
      const res = await api.post("/tetris/score", { score }); // token auto-added
      console.log("Score saved response:", res.data);

      // Update local highscore
      setGameStats(prev => {
        const updatedHighScore = Math.max(prev.highscore, score);
        setHighScore(updatedHighScore);
        return { ...prev, highscore: updatedHighScore };
      });

    } catch (err) {
      console.error("Error saving score:", err);
      if (err.response?.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        window.location.href = "/login";
      } else {
        alert("Error saving score. Try again later.");
      }
    }
  };

  return (
    <div className="TetrisLogic">
      <Board board={board} />
      <GameStats gameStats={gameStats} />
      <Previews tetrominoes={player.tetrominoes} />
      <GameController
        board={board}
        gameStats={gameStats}
        player={player}
        setGameOver={setGameOver}
        setPlayer={setPlayer}
        saveScore={saveScore}
      />
    </div>
  );
};

export default TetrisLogic;
