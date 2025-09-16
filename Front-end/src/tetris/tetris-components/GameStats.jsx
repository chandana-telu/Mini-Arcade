import React from "react";

const GameStats = ({ gameStats }) => {
  const { level, points, linesCompleted, linesPerLevel, highScore } = gameStats;
  const linesToLevel = linesPerLevel - linesCompleted;

  return (
    <ul className="absolute rounded-lg w-32 h-64 list-none text-cyan-200/50 bottom-10 left-[72.2vw] border-2 border-gray-300 text-center">
      <li>Level</li>
      <li className="text-2xl mb-2 text-gray-300">{level}</li>
      <li>Lines to level</li>
      <li className="text-2xl mb-2 text-gray-300">{linesToLevel}</li>
      <li>Points</li>
      <li className="text-2xl mb-2 text-gray-300">{points}</li>
    </ul>
  );
};

export default React.memo(GameStats);