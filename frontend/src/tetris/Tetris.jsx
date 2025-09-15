import "./Tetris.css"

import Game from "./tetris-components/Game";

export default function Tetris() {
  return (
    <div className="Tetris">
      <Game rows={20} columns={10} />
    </div>
  );
}