import { BrowserRouter, Routes, Route } from "react-router-dom";
import MemoryGame from "./pages/MemoryGame";
import RockPaperScissors from "./pages/RockPaperScissors"
import TicTacToe from "./pages/TicTacToe"
import Tetris from "./tetris/Tetris"
import GuessNumber from "./pages/GuessNumber"
import Login from "./pages/Login"
import Register from "./pages/Register";
// import Home from "./pages/Home"
import "./App.css";
import Snake from "./pages/Snake";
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
          <Route path="NumberGuess" element={<GuessNumber />} />
          <Route path="Register" element={<Register />} />
          <Route path="Login" element={<Login />} />
          <Route path="Snake" element={<Snake />} />


        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
