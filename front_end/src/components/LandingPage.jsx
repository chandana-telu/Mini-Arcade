import memoryGameImg from '../assets/memory-thumbnail.png';
import ticTacToeImg from '../assets/tictactoe-thumbnail.png';
import rockPaperScissorsImg from '../assets/RockPaperSciThumb.png';
import guessNumberImg from '../assets/number-thumbnail.png';
import tetrisImg from '../assets/tetris-thumbnail.png';
import snakeImg from '../assets/Snake-thumbnail.png';
import userAvatar from '../assets/user-avatar.png';
import arcadeLogo from '../assets/logo.png';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-orbitron">
      <header className="bg-[#1a1a1a] py-4 px-8 flex justify-between items-center shadow-neon">
        <div className="flex items-center space-x-3">
          <img src={arcadeLogo} alt="Arcade Fusion Logo" className="h-8 w-8" />
          <span className="text-xl font-bold">ARCADE PLANET</span>
        </div>
        <nav className="hidden md:flex space-x-8">
          <a href="#home" className="hover:text-purple-600 transition-colors">Home</a>
          <a href="#games" className="hover:text-purple-600 transition-colors">Games</a>
          <a href="#leaderboard" className="hover:text-purple-600 transition-colors">Leaderboard</a>
          <a href="#about" className="hover:text-purple-600 transition-colors">About</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-full shadow-neon transition-all">
            PLAY NOW
          </button>
          <img src={userAvatar} alt="User Avatar" className="h-10 w-10 rounded-full border-2 border-purple-600 shadow-neon" />
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-purple-900 via-indigo-900 to-black text-center py-20 px-4 relative">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-wide mb-4 text-neon">
            YOUR ARCADE ADVENTURE AWAITS
          </h1>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-8">
            Dive into a world of fun with our collection of exciting mini-games. Sign in or create an account to start playing and compete for high scores!
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full shadow-neon transition-all">
              SIGN IN
            </button>
            <button className="bg-transparent border border-white hover:border-purple-600 hover:text-purple-400 text-white font-bold py-3 px-8 rounded-full transition-colors">
              CREATE ACCOUNT
            </button>
          </div>
        </section>

        <section className="py-20 px-4 bg-black">
          <h2 className="text-4xl font-bold text-center mb-12 text-neon">
            FEATURED GAMES
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* Memory Game */}
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-neon transition-shadow duration-300">
              <img src={memoryGameImg} alt="Memory Game" className="w-full h-48 object-cover" />
              <div className="p-4 text-left">
                <h3 className="text-lg font-bold text-white mb-2">Memory Game</h3>
                <p className="text-gray-400 text-sm">Train your brain, match the pair!</p>
              </div>
            </div>

            {/* Tic Tac Toe */}
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-neon transition-shadow duration-300">
              <img src={ticTacToeImg} alt="Tic Tac Toe" className="w-full h-48 object-cover" />
              <div className="p-4 text-left">
                <h3 className="text-lg font-bold text-white mb-2">Tic Tac Toe</h3>
                <p className="text-gray-400 text-sm">Outsmart, outplay, win the grid</p>
              </div>
            </div>

            {/* Rock Paper Scissors */}
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-neon transition-shadow duration-300">
              <img src={rockPaperScissorsImg} alt="Rock Paper Scissors" className="w-full h-48 object-cover" />
              <div className="p-4 text-left">
                <h3 className="text-lg font-bold text-white mb-2">Rock Paper Scissors</h3>
                <p className="text-gray-400 text-sm">Pick your move - outsmart, outplay, win</p>
              </div>
            </div>

            {/* Guess The Number */}
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-neon transition-shadow duration-300">
              <img src={guessNumberImg} alt="Guess The Number" className="w-full h-48 object-cover" />
              <div className="p-4 text-left">
                <h3 className="text-lg font-bold text-white mb-2">Guess The Number</h3>
                <p className="text-gray-400 text-sm">Think fast - can you guess it?</p>
              </div>
            </div>

            {/* Tetris */}
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-neon transition-shadow duration-300">
              <img src={tetrisImg} alt="Tetris" className="w-full h-48 object-cover" />
              <div className="p-4 text-left">
                <h3 className="text-lg font-bold text-white mb-2">Tetris</h3>
                <p className="text-gray-400 text-sm">Stack the blocks, clear the lines!</p>
              </div>
            </div>

            {/* Snake */}
            <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-neon transition-shadow duration-300">
              <img src={snakeImg} alt="Snake" className="w-full h-48 object-cover" />
              <div className="p-4 text-left">
                <h3 className="text-lg font-bold text-white mb-2">Snake</h3>
                <p className="text-gray-400 text-sm">Grow longer, dodge smarter.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
