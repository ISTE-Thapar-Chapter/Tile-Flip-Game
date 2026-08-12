import React from 'react';

export default function StartScreen({ gridSize, setGridSize, onStartGame }) {
  return (
    <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl z-30 flex flex-col justify-center items-center p-6 rounded-3xl transition-all duration-500 text-center">
      
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-xl shadow-cyan-500/30 mb-4 animate-bounce">
        <i className="fas fa-shapes text-3xl text-white"></i>
      </div>

      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-white">
        MEMORY <span className="text-gradient-cyan">ARCHITECT</span>
      </h2>
      <p className="text-slate-300 text-sm sm:text-base max-w-xs sm:max-w-sm mb-6">
        Flip the tiles, uncover tech stacks, and match identical pairs before time runs out!
      </p>

      {/* Difficulty Selector */}
      <div className="mb-6 flex flex-col items-center gap-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Grid Size</span>
        <div className="flex gap-2 p-1 bg-slate-900/80 rounded-xl border border-slate-800">
          <button
            onClick={() => setGridSize('4x3')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              gridSize === '4x3' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Easy (4x3)
          </button>
          <button
            onClick={() => setGridSize('4x4')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              gridSize === '4x4' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Medium (4x4)
          </button>
          <button
            onClick={() => setGridSize('4x5')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              gridSize === '4x5' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Hard (4x5)
          </button>
        </div>
      </div>

      <button
        onClick={onStartGame}
        className="glass-button px-8 py-3.5 text-lg font-bold rounded-2xl text-white shadow-lg flex items-center gap-3"
      >
        <span>PLAY GAME</span>
        <i className="fas fa-play text-xs text-cyan-300"></i>
      </button>

    </div>
  );
}
