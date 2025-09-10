import "./styles.css";

import Game from "./tetris-components/Game";

export default function Tetris() {
  return (
    <div className="App">
      <Game rows={20} columns={10} />
    </div>
  );
}