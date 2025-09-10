import { BrowserRouter, Routes, Route } from "react-router-dom";
import MemoryGame from "./pages/MemoryGame";
import RockPaperScissors from "./pages/RockPaperScissors"
import TicTacToe from "./pages/TicTacToe"
import GuessNumber from "./pages/GuessNumber"
import Home from "./pages/Home"
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="MemoryGame" element={<MemoryGame />} />
          <Route path="RockPaper" element={<RockPaperScissors />} />
          <Route path="TicTacToe" element={<TicTacToe />} />
          <Route path="NumberGuess" element={<GuessNumber />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
