import React from "react";

import { buildBoard } from "../utils/Board";
import { transferToBoard } from "../utils/Tetrominoes";

import BoardCell from "./BoardCell";

const Preview = ({ tetromino, index }) => {
  const { shape, className } = tetromino;

  const board = buildBoard({ rows: 4, columns: 4 });

  const style = { top: `${index * 15}vw` };

  board.rows = transferToBoard({
    className,
    isOccupied: false,
    position: { row: 0, column: 0 },
    rows: board.rows,
    shape
  });

  return (
    <div 
      className="Preview absolute top-0 right-[72.2vw] bg-[rgba(43,74,161,0.1)] border-[10px] border-[rgba(73,108,155,0)] rounded-lg"
      style={style}
    >
      <div className="Preview-board grid gap-0.5 grid-rows-4 grid-cols-4 w-[5vw] h-[11vh]">
        {board.rows.map((row, y) =>
          row.map((cell, x) => (
            <BoardCell key={x * board.size.columns + x} cell={cell} />
          ))
        )}
      </div>
    </div>
  );
};

export default React.memo(Preview);