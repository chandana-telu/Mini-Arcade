import "./TetrisLogic.css";

import Board from "./Board";
import GameController from "./GameController";
import GameStats from "./GameStats";
import Previews from "./Previews";

import { useBoard } from "../hooks/useBoard";
import { useGameStats } from "../hooks/useGameStats";
import { usePlayer } from "../hooks/usePlayer";

import { useEffect, useState } from "react";
import api from "../../api/axios"; // Axios instance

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

  // Fetch high score from backend
  useEffect(() => {
    const fetchHighScore = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.warn("No token found, skipping high score fetch.");
          return;
        }

        const res = await api.get("/tetris/highscore", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.length > 0) {
          const fetchedHighScore = res.data[0].score;
          setHighScore(fetchedHighScore);
          setGameStats((prev) => ({ ...prev, highscore: fetchedHighScore }));
        }
      } catch (err) {
        console.error("Error fetching high score:", err);
      }
    };
    fetchHighScore();
  }, []);

  // Save score to backend
  const saveScore = async (score) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        console.warn("No token found, cannot save score.");
        return;
      }

      console.log("Saving score to backend:", score);
      const res = await api.post(
        "/tetris/score",
        { score },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log("Score saved response:", res.data);

      // Update highscore locally
      setGameStats((prev) => {
        const updatedHighScore = Math.max(prev.highscore, score);
        setHighScore(updatedHighScore); // also update separate state
        return { ...prev, highscore: updatedHighScore };
      });
    } catch (err) {
      console.error("Error saving score:", err);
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
