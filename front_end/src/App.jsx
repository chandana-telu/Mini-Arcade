import { BrowserRouter, Routes, Route } from "react-router-dom";
import MemoryGame from "./pages/MemoryGame";
import RockPaperScissors from "./pages/RockPaperScissors"
import TicTacToe from "./pages/TicTacToe"
import Tetris from "./tetris/Tetris"
import Home from "./pages/Home"
import "./App.css";
import LandingPage from "./components/LandingPage";

function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="MemoryGame" element={<MemoryGame />} />
          <Route path="RockPaper" element={<RockPaperScissors />} />
          <Route path="TicTacToe" element={<TicTacToe />} />
          <Route path="Tetris" element={<Tetris />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
