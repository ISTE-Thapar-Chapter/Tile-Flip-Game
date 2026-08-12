import React from 'react';

export default function GameOverScreen({ isWin, score, time, flips, matchedPairs, lives, maxTime, onRestart }) {
  const accuracy = flips > 0 ? Math.round((matchedPairs * 2 / flips) * 100) : 100;

  // Star calculation
  let starsCount = 1;
  if (lives >= 4 && time >= maxTime * 0.4) starsCount = 3;
  else if (lives >= 2 && time >= maxTime * 0.2) starsCount = 2;

  return (
    <div className="absolute inset-0 bg-slate-950/95 backdrop-blur-xl z-30 flex flex-col justify-center items-center p-6 rounded-3xl transition-all duration-500 text-center">
      
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-3 ${
        isWin ? 'bg-amber-500/20 border border-amber-500/40 animate-pulse' : 'bg-red-500/20 border border-red-500/40'
      }`}>
        <i className={`fas ${isWin ? 'fa-trophy text-amber-400' : 'fa-skull text-red-400'} text-3xl`}></i>
      </div>

      <h2 className={`text-3xl sm:text-4xl font-extrabold mb-1 ${isWin ? 'text-gradient-gold' : 'text-red-500'}`}>
        {isWin ? 'VICTORY!' : 'GAME OVER'}
      </h2>
      <p className="text-sm sm:text-base text-slate-300 mb-4 max-w-xs">
        {isWin ? 'Outstanding! You matched all pairs in record time.' : "Don't give up! Try again to beat your high score."}
      </p>

      {/* Stars */}
      <div className="flex gap-2 text-2xl text-amber-400 mb-5">
        {isWin ? (
          [0, 1, 2].map((i) => (
            i < starsCount ? (
              <i key={i} className="fas fa-star text-amber-400 drop-shadow-[0_0_10px_rgba(245,158,11,0.8)] animate-bounce" style={{ animationDelay: `${i * 0.15}s` }}></i>
            ) : (
              <i key={i} className="far fa-star text-slate-600"></i>
            )
          ))
        ) : (
          [0, 1, 2].map((i) => (
            <i key={i} className="far fa-star text-slate-700"></i>
          ))
        )}
      </div>

      {/* Stats Recap */}
      <div className="grid grid-cols-3 gap-3 w-full max-w-xs bg-slate-900/80 p-3 rounded-xl border border-slate-800 mb-6 text-xs">
        <div className="flex flex-col">
          <span className="text-slate-400 font-medium">Final Score</span>
          <span className="font-mono-space text-sm font-bold text-cyan-400">{score}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-slate-400 font-medium">Time Left</span>
          <span className="font-mono-space text-sm font-bold text-purple-400">{time}s</span>
        </div>
        <div className="flex flex-col">
          <span className="text-slate-400 font-medium">Accuracy</span>
          <span className="font-mono-space text-sm font-bold text-emerald-400">{accuracy}%</span>
        </div>
      </div>

      <button
        onClick={onRestart}
        className="glass-button px-8 py-3.5 text-lg font-bold rounded-2xl text-white shadow-lg flex items-center gap-3"
      >
        <i className="fas fa-redo-alt text-xs text-cyan-300"></i>
        <span>PLAY AGAIN</span>
      </button>

    </div>
  );
}
