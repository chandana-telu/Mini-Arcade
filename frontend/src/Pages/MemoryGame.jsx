import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // <-- import useNavigate
import axios from "axios";
import Helmet from "../assets/Memory_game_images/Helmet.png";
import Potion from "../assets/Memory_game_images/Potion.png";
import Ring from "../assets/Memory_game_images/Ring.png";
import Scroll from "../assets/Memory_game_images/Scroll_icon.png";
import Shield from "../assets/Memory_game_images/Shield.png";
import Sword from "../assets/Memory_game_images/Sword.png";
import Axe from "../assets/Memory_game_images/Axe.jpg";
import Book from "../assets/Memory_game_images/Book.jpg";
import Crown from "../assets/Memory_game_images/crown.jpg";
import Lantern from "../assets/Memory_game_images/lantern.png";
import Key from "../assets/Memory_game_images/key.png";
import Gem from "../assets/Memory_game_images/gem.png";
import Map from "../assets/Memory_game_images/Map.png";
import Coin from "../assets/Memory_game_images/Coin.png";
import Treasure from "../assets/Memory_game_images/Treasure.jpg";
import CardBack from "../assets/Memory_game_images/card-back.jpeg";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

const cardImages = [
  { src: Helmet, matched: false },
  { src: Potion, matched: false },
  { src: Ring, matched: false },
  { src: Scroll, matched: false },
  { src: Shield, matched: false },
  { src: Sword, matched: false },
  { src: Axe, matched: false },
  { src: Book, matched: false },
  { src: Crown, matched: false },
  { src: Lantern, matched: false },
  { src: Key, matched: false },
  { src: Gem, matched: false },
  { src: Map, matched: false },
  { src: Coin, matched: false },
  { src: Treasure, matched: false },
];

function MemoryGame() {
  const navigate = useNavigate(); 
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [playerName, setPlayerName] = useState("");
  const { width, height } = useWindowSize();

  const shuffleCards = () => {
    const shuffled = [...cardImages, ...cardImages]
      .sort(() => Math.random() - 0.5)
      .map((card) => ({ ...card, id: Math.random() }));

    setChoiceOne(null);
    setChoiceTwo(null);
    setCards(shuffled);
    setTurns(0);
    setGameWon(false);
  };

  const handleChoice = (card) => {
    if (!disabled && !card.matched && card !== choiceOne) {
      choiceOne ? setChoiceTwo(card) : setChoiceOne(card);
    }
  };

  useEffect(() => {
    if (choiceOne && choiceTwo) {
      setDisabled(true);
      if (choiceOne.src === choiceTwo.src && choiceOne.id !== choiceTwo.id) {
        setCards((prev) =>
          prev.map((card) =>
            card.src === choiceOne.src ? { ...card, matched: true } : card
          )
        );
        resetTurn();
      } else {
        setTimeout(() => resetTurn(), 1000);
      }
    }
  }, [choiceOne, choiceTwo]);

  const resetTurn = () => {
    setChoiceOne(null);
    setChoiceTwo(null);
    setTurns((prev) => prev + 1);
    setDisabled(false);
  };

  useEffect(() => {
    shuffleCards();
  }, []);

  useEffect(() => {
    if (cards.length > 0 && cards.every((card) => card.matched)) {
      setGameWon(true);
    }
  }, [cards]);

  const saveScore = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/memory", {
        name: playerName.trim() || "Anonymous",
        turns, 
      });

      alert(`🎉 Score Saved! Your Score: ${res.data.score}`);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to save score");
    }
  };

  const finalScore = Math.max(1000 - Math.max(turns - 15, 0) * 25, 0);

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-gradient-to-br from-purple-900 via-pink-900 to-black text-white p-4 relative overflow-hidden">
      
<button
  onClick={() => navigate("/Games")}
  className="
    absolute top-4 left-4
    px-5 py-2.5
    font-semibold text-white
    rounded-full
    bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500
    shadow-lg shadow-purple-400/50
    transform transition duration-300 ease-in-out
    hover:scale-110 hover:shadow-xl hover:from-pink-500 hover:via-purple-500 hover:to-indigo-600
    focus:outline-none focus:ring-2 focus:ring-purple-300
  "
>
  🔙 Back
</button>


      {gameWon && (
        <Confetti width={width} height={height} numberOfPieces={150} recycle={false} />
      )}

      <h1 className="mt-6 text-3xl font-extrabold">🎮 Memory Game</h1>

      <button
        onClick={shuffleCards}
        className="mt-4 mb-4 px-6 py-2 font-bold rounded-2xl bg-green-500"
      >
        🔄 New Game
      </button>

      {gameWon && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
          <div className="bg-white text-black p-6 rounded-2xl shadow-2xl text-center max-w-sm w-full">
            <h2 className="text-2xl font-bold mb-4">🎉 You Won!</h2>
            <p className="text-lg">Turns: {turns}</p>
            <p className="text-lg font-semibold">Score: {finalScore}</p>

            <input
              type="text"
              placeholder="Enter your name"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              className="mt-4 px-3 py-2 w-full rounded border border-gray-400"
            />

            <div className="mt-4 flex justify-center gap-3">
              <button
                onClick={saveScore}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg"
              >
                Save Score
              </button>
              <button
                onClick={shuffleCards}
                className="px-4 py-2 bg-green-600 text-white rounded-lg"
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-[repeat(auto-fit,minmax(80px,1fr))] gap-2 max-w-6xl">
        {cards.map((card) => {
          const flipped =
            card === choiceOne || card === choiceTwo || card.matched;
          return (
            <div
              key={card.id}
              onClick={() => handleChoice(card)}
              className={`aspect-square cursor-pointer rounded-xl ${
                flipped ? "bg-blue-500" : "bg-gray-700"
              }`}
            >
              <img
                src={flipped ? card.src : CardBack}
                alt="card"
                className="w-full h-full rounded-lg object-cover"
              />
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-lg">Turns: {turns}</p>
    </div>
  );
}

export default MemoryGame;
