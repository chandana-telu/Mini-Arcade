import "./GameController.css";

import { Action, actionForKey, actionIsDrop } from "../utils/Input";
import { playerController } from "../utils/PlayerController";

import { useDropTime } from "../hooks/useDropTime";
import { useInterval } from "../hooks/useInterval";

const GameController = ({
  board,
  gameStats,
  player,
  setGameOver,
  setPlayer,
  saveScore   // Save score when quitting
}) => {
  const [dropTime, pauseDropTime, resumeDropTime] = useDropTime({
    gameStats
  });

  useInterval(() => {
    handleInput({ action: Action.SlowDrop });
  }, dropTime);

  const onKeyUp = ({ code }) => {
    const action = actionForKey(code);
    if (actionIsDrop(action)) resumeDropTime();
  };

  const onKeyDown = ({ code }) => {
    const action = actionForKey(code);

    if (action === Action.Pause) {
      if (dropTime) {
        pauseDropTime();
      } else {
        resumeDropTime();
      }
    } else if (action === Action.Quit) {
      handleQuit();
    } else {
      if (actionIsDrop(action)) pauseDropTime();
      if (!dropTime) {
        return;
      }
      handleInput({ action });
    }
  };

  const handleInput = ({ action }) => {
    playerController({
      action,
      board,
      player,
      setPlayer,
      setGameOver
    });
  };

  const handlePause = () => {
    if (dropTime) {
      pauseDropTime();
    } else {
      resumeDropTime();
    }
  };

  const handleQuit = () => {
    setGameOver(true);
    console.log("Quitting. Saving score:", gameStats.points);
    if (saveScore) {
      saveScore(gameStats.points);
    }
};

  return (
    <div className="GameControllerWrapper">
      <input
        className="GameController"
        type="text"
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        autoFocus
      />
      <div className="GameControllerButtons">
        <button onClick={handlePause} className="pause-button">
          {dropTime ? "Pause" : "Resume"}
        </button>
        <button onClick={handleQuit} className="quit-button">
          Quit
        </button>
      </div>
    </div>
  );
};

export default GameController;
