import React, { useState, useEffect } from "react";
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
import CardBack from "../assets/Memory_game_images/card-back.png";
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
  const [cards, setCards] = useState([]);
  const [turns, setTurns] = useState(0);
  const [choiceOne, setChoiceOne] = useState(null);
  const [choiceTwo, setChoiceTwo] = useState(null);
  const [disabled, setDisabled] = useState(false);
  const [gameWon, setGameWon] = useState(false);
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

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-gradient-to-br from-purple-900 via-pink-900 to-black text-white p-4 relative overflow-hidden">
      {/* Confetti */}
      {gameWon && (
        <Confetti
          width={width}
          height={height}
          numberOfPieces={150}
          recycle={false}
          gravity={0.3}
          tweenDuration={6000}
          initialVelocityX={{ min: -5, max: 5 }}
          initialVelocityY={{ min: -10, max: -5 }}
          colors={["#FBBF24", "#10B981", "#3B82F6", "#EC4899", "#F87171"]}
        />
      )}

      {/* Title */}
      <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 drop-shadow-xl tracking-wide animate-bounce text-center">
        🎮 Memory Game
      </h1>

      {/* New Game Button */}
      <button
        onClick={shuffleCards}
        className="mt-4 mb-4 px-6 py-2 sm:px-8 sm:py-3 text-lg sm:text-xl font-bold rounded-2xl shadow-2xl bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 animate-pulse"
      >
        🔄 New Game
      </button>

      {/* Victory Message */}
      {gameWon && (
        <div className="absolute top-1/4 text-xl sm:text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-yellow-300 to-green-400 animate-pulse drop-shadow-2xl text-center">
          🎉 You Won! 🎉 <br />
          Turns Taken: {turns}
        </div>
      )}

      {/* Game Grid */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(80px,1fr))] sm:grid-cols-[repeat(auto-fit,minmax(100px,1fr))] gap-1 sm:gap-2 w-full max-w-6xl">
        {cards.map((card) => {
          const flipped =
            card === choiceOne || card === choiceTwo || card.matched;
          return (
            <div
              key={card.id}
              onClick={() => handleChoice(card)}
              className={`aspect-square cursor-pointer rounded-xl flex items-center justify-center shadow-lg transform transition-all duration-300 hover:scale-105 ${
                flipped
                  ? "bg-gradient-to-tr from-cyan-500 to-blue-600 ring-2 ring-cyan-400"
                  : "bg-gradient-to-tr from-gray-700 to-gray-800 hover:shadow-cyan-500/50"
              }`}
            >
              <img
                src={flipped ? card.src : CardBack}
                alt="card"
                className="w-full h-full rounded-lg object-cover transition-transform duration-500 transform hover:scale-105"
              />
            </div>
          );
        })}
      </div>

      {/* Turns Counter */}
      <p className="mt-4 text-lg sm:text-xl md:text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-md animate-pulse">
        Turns: {turns}
      </p>
    </div>
  );
}

export default MemoryGame;
