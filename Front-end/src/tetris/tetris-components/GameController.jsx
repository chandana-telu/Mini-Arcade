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
  saveScore // Save score when quitting or on automatic game over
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
    // Wrap setGameOver so we can react to automatic game over and save score
    const wrappedSetGameOver = (isGameOver) => {
      if (isGameOver) {
        console.log("GameController detected automatic game over. Saving score:", gameStats.points);
        if (saveScore) {
          saveScore(gameStats.points);
        }
      }
      // forward the call to the real setGameOver prop
      setGameOver(isGameOver);
    };

    playerController({
      action,
      board,
      player,
      setPlayer,
      setGameOver: wrappedSetGameOver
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
    <div className="relative text-center">
      <input
        className="absolute -top-[100em]" // Keep it out of view
        type="text"
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        autoFocus
      />
      <div className="flex justify-center gap-2.5 mt-5">
        <button 
          onClick={handlePause} 
          className="px-5 py-2.5 text-base border-none rounded-lg bg-gray-800 text-white cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-600"
        >
          {dropTime ? "Pause" : "Resume"}
        </button>
        <button 
          onClick={handleQuit} 
          className="px-5 py-2.5 text-base border-none rounded-lg bg-gray-800 text-white cursor-pointer transition-colors duration-300 ease-in-out hover:bg-gray-600"
        >
          Quit
        </button>
      </div>
    </div>
  );
};

export default GameController;
