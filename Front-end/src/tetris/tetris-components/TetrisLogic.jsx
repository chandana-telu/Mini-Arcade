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
        const username = localStorage.getItem("username");
        if (!token || !username) {
          console.warn("No token or username found, skipping high score fetch.");
          return;
        }

        const res = await api.get("/tetris/highscore", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data.length > 0) {
          const userScore = res.data.find((s) => s.username === username);
          if (userScore) {
            setHighScore(userScore.score);
            setGameStats((prev) => ({ ...prev, highscore: userScore.score }));
          }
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
      const username = localStorage.getItem("username");
      if (!token || !username) {
        console.warn("No token or username found, cannot save score.");
        return;
      }

      console.log("Saving score to backend:", score, "for user:", username);

      const res = await api.post(
        "/tetris/score",
        { score },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Score saved response:", res.data);

      // Update highscore locally if new score is higher
      setGameStats((prev) => {
        const updatedHighScore = Math.max(prev.highscore, score);
        setHighScore(updatedHighScore);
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
