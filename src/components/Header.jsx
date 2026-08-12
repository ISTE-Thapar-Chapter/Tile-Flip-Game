import React from 'react';

export default function Header({ isMuted, toggleMute, highScore }) {
  return (
    <div className="flex justify-between items-center pb-2 border-b border-slate-700/50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <i className="fas fa-layer-group text-white text-lg"></i>
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold tracking-wide text-white flex items-center gap-2">
            ISTE <span className="text-gradient-cyan">TILE MATCH</span>
          </h1>
          <p className="text-xs text-slate-400 font-medium">Cyber Memory Arcade</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={toggleMute}
          title="Toggle Sound"
          className={`w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-slate-700 border text-cyan-400 flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md ${
            isMuted ? 'border-red-500/40 text-red-400' : 'border-slate-700'
          }`}
        >
          <i className={`fas ${isMuted ? 'fa-volume-mute' : 'fa-volume-up'} text-base`}></i>
        </button>

        <div className="px-3 py-1.5 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-semibold flex items-center gap-1.5 shadow-sm">
          <i className="fas fa-trophy text-amber-400"></i>
          <span>BEST: <span className="font-mono-space text-white">{highScore}</span></span>
        </div>
      </div>
    </div>
  );
}
