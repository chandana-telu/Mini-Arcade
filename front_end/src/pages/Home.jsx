import { Link } from "react-router-dom";

function Home() {
  const games = [
    {
      name: "🎮 Memory Game",
      path: "/MemoryGame",
      desc: "Match pairs of fantasy items to win!",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      name: "✊✋✌ Rock Paper Scissors",
      path: "/RockPaper",
      desc: "Classic battle of hands – beat the AI!",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      name: "❌⭕ Tic Tac Toe",
      path: "/TicTacToe",
      desc: "Play against a friend or test your skills!",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      name: "Tetris",
      path: "/Tetris",
      desc: "Play against a friend or test your skills!",
      gradient: "from-green-500 to-emerald-500",
    },
    {
      name: "🔢 Number Guess",
      path: "/NumberGuess",
      desc: "Guess the secret number before chances run out!",
      gradient: "from-orange-500 to-yellow-500",
    },
    {
      name: "🐍 Neon Snake",
      path: "/Snake",
      desc: "Eat the food, grow your snake, and avoid collisions!",
      gradient: "from-green-400 to-teal-500",
    }

  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6">
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 mb-10 drop-shadow-lg animate-pulse">
        🎉 Mini Arcade
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-5xl">
        {games.map((game, i) => (
          <Link
            key={i}
            to={game.path}
            className={`rounded-2xl p-6 shadow-2xl bg-gradient-to-tr ${game.gradient} transform hover:scale-105 transition duration-300 flex flex-col justify-between`}
          >
            <h2 className="text-2xl font-bold mb-3">{game.name}</h2>
            <p className="text-sm md:text-base opacity-90">{game.desc}</p>
            <button className="mt-4 bg-black bg-opacity-40 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-opacity-60 transition">
              ▶ Play Now
            </button>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
