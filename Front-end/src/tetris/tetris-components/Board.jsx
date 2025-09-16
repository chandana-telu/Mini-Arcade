import BoardCell from "./BoardCell";

const Board = ({ board }) => {
  const boardStyles = {
    gridTemplateRows: `repeat(${board.size.rows}, 1fr)`,
    gridTemplateColumns: `repeat(${board.size.columns}, 1fr)`
  };

  return (
    <div 
      className="mx-auto my-8 grid w-[25vw] h-[80vh] bg-black border-8 border-black rounded-lg shadow-xl"
      style={boardStyles}
    >
      {board.rows.map((row, y) =>
        row.map((cell, x) => (
          <BoardCell key={x * board.size.columns + x} cell={cell} />
        ))
      )}
    </div>
  );
};

export default Board;