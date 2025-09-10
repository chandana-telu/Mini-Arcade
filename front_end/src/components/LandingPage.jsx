import React from 'react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <header className="py-4 px-8 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <img src="path/to/arcade-fusion-logo.png" alt="Arcade Fusion Logo" className="h-8 w-8" />
          <span className="text-xl font-bold">THE FUN ZONE</span>
        </div>
        <nav className="hidden md:flex space-x-6">
          <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
          <a href="#games" className="hover:text-purple-400 transition-colors">Games</a>
          <a href="#leaderboard" className="hover:text-purple-400 transition-colors">Leaderboard</a>
          <a href="#about" className="hover:text-purple-400 transition-colors">About</a>
        </nav>
        <div className="flex items-center space-x-4">
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full transition-colors hidden md:block">
            PLAY NOW
          </button>
          <div className="h-10 w-10 rounded-full overflow-hidden">
            <img src="path/to/user-avatar.png" alt="User Avatar" className="h-full w-full object-cover" />
          </div>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-purple-900 via-indigo-900 to-black text-center py-20 px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-wide mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            YOUR ARCADE ADVENTURE AWAITS
          </h1>
          <p className="max-w-2xl mx-auto text-gray-300 text-lg mb-8">
            Dive into a world of fun with our collection of exciting mini-games. Sign in or
            create an account to start playing and compete for high scores!
          </p>
          <div className="flex justify-center space-x-4 mt-6">
            <button className="whitespace-nowrap bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-full transition-colors">
              SIGN IN
            </button>
            <button className="whitespace-nowrap bg-transparent border border-white hover:border-purple-600 hover:text-purple-400 text-white font-bold py-3 px-8 rounded-full transition-colors">
              CREATE ACCOUNT
            </button>
          </div>
        </section>

        <section className="py-20 px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-purple-400">
            FEATURED GAMES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {/* Game Card 1: Memory Game*/}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 duration-300">
              <img src="path/to/pixel-racer.jpg" alt="Pixel Racer" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Memory Game</h3>
                <p className="text-gray-400">Train your brain, match the pair!</p>
              </div>
            </div>

            {/* Game Card 2: Tic Tac toe */}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 duration-300">
              <img src="path/to/puzzle-mania.jpg" alt="Puzzle Mania" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Tic Tac Toe</h3>
                <p className="text-gray-400">Outsmart, outplay, win the grid</p>
              </div>
            </div>

            {/* Game Card 3: Rock paper scissors */}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 duration-300">
              <img src="path/to/space-shooter.jpg" alt="Space Shooter" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Rock Paper Scissors</h3>
                <p className="text-gray-400">Pick your move - outsmart, outplay, win</p>
              </div>
            </div>

            {/* Game Card 4: Guess the Number */}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 duration-300">
              <img src="path/to/adventure-quest.jpg" alt="Adventure Quest" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Guess The Number</h3>
                <p className="text-gray-400">Think fast - can you guess it?</p>
              </div>
            </div>

            {/* Game Card 5: Tetris */}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 duration-300">
              <img src="path/to/adventure-quest.jpg" alt="Adventure Quest" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Tetris</h3>
                <p className="text-gray-400">Stack the blocks, clear the lines!!</p>
              </div>
            </div>

            {/* Game Card 6: Snake */}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg transition-transform transform hover:scale-105 duration-300">
              <img src="path/to/adventure-quest.jpg" alt="Adventure Quest" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold mb-2">Snake</h3>
                <p className="text-gray-400">Grow longer, dodge smarter.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
