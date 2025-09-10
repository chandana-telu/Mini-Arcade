import React, { useState, useEffect } from "react";
import RockImg from "../assets/Rockpaper/stone.png";
import PaperImg from "../assets/Rockpaper/Paper.png";
import ScissorsImg from "../assets/Rockpaper/Scissors.png";

const choices = [
  { name: "rock", image: RockImg },
  { name: "paper", image: PaperImg },
  { name: "scissors", image: ScissorsImg }
];

function Game() {
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [animate, setAnimate] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [shake, setShake] = useState(false);
  const [confetti, setConfetti] = useState([]);

  const play = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    setUserChoice(choice);
    setComputerChoice(compChoice);
    setAnimate(true);
    checkWinner(choice.name, compChoice.name);
  };

  const checkWinner = (user, computer) => {
    if (user === computer) setResult("It's a Draw! 🤝");
    else if (
      (user === "rock" && computer === "scissors") ||
      (user === "paper" && computer === "rock") ||
      (user === "scissors" && computer === "paper")
    ) {
      setResult("You Win! 🎉");
      generateConfetti();
    } else {
      setResult("You Lose! 😢");
      setShake(true);
    }
  };

  // Countdown & auto-reset
  useEffect(() => {
    if (userChoice && computerChoice) {
      setCountdown(3);
      const interval = setInterval(() => {
        setCountdown(prev => prev - 1);
      }, 1000);

      const timeout = setTimeout(() => {
        setUserChoice(null);
        setComputerChoice(null);
        setResult("");
        setAnimate(false);
        setShake(false);
        setConfetti([]);
        setCountdown(3);
      }, 3000);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [userChoice, computerChoice]);

  const generateConfetti = () => {
    const confs = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100 + "vw",
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      size: Math.random() * 8 + 4 + "px"
    }));
    setConfetti(confs);
  };

  return (
    <main className="relative flex flex-col items-center justify-around h-screen w-screen overflow-hidden bg-gradient-to-br from-purple-900 via-indigo-900 to-pink-900">
      
      {/* Background animated waves */}
      <div className="absolute inset-0 before:absolute before:inset-0 before:bg-gradient-to-r before:from-purple-700 before:via-pink-600 before:to-indigo-700 before:opacity-20 before:animate-wave"></div>

      {/* Stars */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div key={i} className={`absolute bg-white rounded-full w-1 h-1 animate-star`} style={{top: `${Math.random()*100}%`, left: `${Math.random()*100}%`, animationDelay: `${Math.random()*5}s`}}></div>
        ))}
      </div>

      {/* Title */}
      <h1 className="relative z-10 text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-yellow-400 to-cyan-400 animate-flicker drop-shadow-[0_0_20px_rgb(255,0,255)] text-center mb-6">
        Rock Paper Scissors
      </h1>

      {/* Choice buttons */}
      <div className="relative z-10 flex flex-wrap justify-center gap-6">
        {choices.map((choice, index) => (
          <button
            key={choice.name}
            onClick={() => play(choice)}
            className={`relative flex flex-col items-center justify-center w-24 sm:w-32 h-24 sm:h-32
              bg-gradient-to-br from-pink-500 via-purple-700 to-indigo-800
              rounded-3xl shadow-neon text-white font-bold
              transition-transform duration-500 focus:outline-none
              ${animate && userChoice?.name === choice.name ? "shadow-flash animate-flash" : "hover:scale-110 hover:shadow-neon-glow"}
            `}
          >
            <img
              src={choice.image}
              alt={choice.name}
              className="w-16 sm:w-20 h-16 sm:h-20 object-contain animate-bounce-fast"
            />
            <span className="mt-2">{choice.name.toUpperCase()}</span>
          </button>
        ))}
      </div>

      {/* Single neon box with both choices */}
      {userChoice && computerChoice && (
        <div className={`relative z-10 flex flex-col items-center justify-center w-full max-w-md p-6 bg-black/50 border-4 border-pink-500 rounded-3xl shadow-neon-glow ${shake ? "animate-shake" : ""}`}>
          <h2 className="text-xl sm:text-2xl font-bold text-pink-400 mb-4 animate-pulse-flicker">Choices</h2>
          <div className="flex justify-around items-center w-full gap-4 sm:gap-6">
            <div className="flex flex-col items-center animate-slide-left">
              <span className="text-cyan-400 font-semibold mb-2">You</span>
              <img
                src={userChoice.image}
                alt={userChoice.name}
                className="w-20 sm:w-28 h-20 sm:h-28 object-contain animate-bounce-fast"
              />
            </div>
            <span className="text-yellow-400 text-2xl font-extrabold animate-flicker">VS</span>
            <div className="flex flex-col items-center animate-slide-right">
              <span className="text-red-400 font-semibold mb-2">Computer</span>
              <img
                src={computerChoice.image}
                alt={computerChoice.name}
                className="w-20 sm:w-28 h-20 sm:h-28 object-contain animate-bounce-fast"
              />
            </div>
          </div>

          {/* Countdown timer */}
          <div className="absolute top-2 right-4 text-white font-bold text-lg animate-pulse-flicker">
            Next Round: {countdown}
          </div>
        </div>
      )}

      {/* Confetti */}
      {confetti.map(c => (
        <div key={c.id} className="absolute rounded-full" style={{
          left: c.left,
          width: c.size,
          height: c.size,
          backgroundColor: c.color,
          top: '-10px',
          animation: `confetti-fall ${2 + Math.random()*1}s linear forwards`,
          zIndex:10
        }} />
      ))}

      {/* Result */}
      {result && (
        <p className="relative z-10 text-3xl sm:text-4xl font-extrabold mt-4 bg-clip-text text-transparent
          bg-gradient-to-r from-green-300 via-blue-400 to-purple-500
          animate-glitch drop-shadow-[0_0_20px_rgb(0,255,255)]">
        {result}</p>
      )}

      {/* Custom Tailwind Animations */}
      <style>{`
        @keyframes bounce-fast { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        .animate-bounce-fast { animation: bounce-fast 0.5s infinite; }

        @keyframes flicker { 0%,19%,21%,23%,25%,54%,56%,100% { opacity:1; } 20%,22%,24%,55% { opacity:0.3; } }
        .animate-flicker { animation: flicker 1.5s infinite; }

        @keyframes pulse-flicker { 0%,100%{ transform:scale(1); opacity:1; } 50%{ transform:scale(1.1); opacity:0.7; } }
        .animate-pulse-flicker { animation: pulse-flicker 1.2s infinite; }

        @keyframes slide-left { 0% { transform: translateX(-100%) scale(0.5); opacity:0; } 100% { transform: translateX(0) scale(1); opacity:1; } }
        @keyframes slide-right { 0% { transform: translateX(100%) scale(0.5); opacity:0; } 100% { transform: translateX(0) scale(1); opacity:1; } }
        .animate-slide-left { animation: slide-left 0.7s ease-out forwards; }
        .animate-slide-right { animation: slide-right 0.7s ease-out forwards; }

        @keyframes flash { 0%,100% { box-shadow:0 0 10px #ff00ff,0 0 20px #ff00ff,0 0 40px #ff00ff; } 50% { box-shadow:0 0 30px #ff00ff,0 0 40px #ff00ff,0 0 60px #ff00ff; } }
        .animate-flash { animation: flash 0.4s infinite alternate; }

        @keyframes shake { 0% { transform: translateX(0); } 25% { transform: translateX(-10px); } 50% { transform: translateX(10px); } 75% { transform: translateX(-10px); } 100% { transform: translateX(0); } }
        .animate-shake { animation: shake 0.5s; }

        @keyframes star { 0% { opacity:0; transform:translateY(0); } 50% { opacity:1; transform:translateY(-10px); } 100% { opacity:0; transform:translateY(0); } }
        .animate-star { animation: star 3s infinite; }

        @keyframes confetti-fall { 0% { transform: translateY(0); opacity:1; } 100% { transform: translateY(100vh); opacity:0; } }

        @keyframes wave { 0%{background-position:0 0;} 100%{background-position:200% 0;} }
        .animate-wave { animation: wave 15s linear infinite; background-size:200% 100%; }

        @keyframes glitch { 0% { text-shadow: 2px 0 red; } 20% { text-shadow: -2px 0 cyan; } 40% { text-shadow: 2px 0 magenta; } 60% { text-shadow: -2px 0 lime; } 80% { text-shadow: 2px 0 yellow; } 100% { text-shadow: 0 0 white; } }
        .animate-glitch { animation: glitch 0.2s infinite; }

        .shadow-neon { box-shadow:0 0 10px #ff00ff,0 0 20px #ff00ff,0 0 40px #ff00ff; }
        .shadow-neon-glow { box-shadow:0 0 15px #ff00ff,0 0 25px #ff00ff,0 0 50px #ff00ff; }
        .shadow-flash { box-shadow:0 0 20px #00ffff,0 0 40px #00ffff,0 0 80px #00ffff; }
      `}</style>
    </main>
  );
}

export default Game;
