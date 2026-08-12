import React from 'react';

export default function HUD({ lives, maxLives, score, flips, time, maxTime }) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const percentage = time / maxTime;
  const strokeDashoffset = 100 - percentage * 100;
  const isEmergency = time <= 15;

  return (
    <div className={`glass-panel p-3 sm:p-4 rounded-2xl flex flex-wrap justify-between items-center gap-3 transition-all duration-300 ${isEmergency ? 'emergency-glow' : ''}`}>
      
      {/* Lives */}
      <div className="flex flex-col gap-1">
        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">LIVES</span>
        <div className="flex gap-1.5 text-xl text-red-500">
          {Array.from({ length: maxLives }).map((_, i) => (
            <i
              key={i}
              className={`fas fa-heart heart ${i >= lives ? 'heart-lost' : 'drop-shadow-[0_0_8px_rgba(239,68,68,0.6)]'}`}
            ></i>
          ))}
        </div>
      </div>

      {/* Score */}
      <div className="flex flex-col gap-1 items-center">
        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">SCORE</span>
        <div className="font-mono-space text-xl sm:text-2xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(0,240,255,0.4)]">
          {score}
        </div>
      </div>

      {/* Flips */}
      <div className="flex flex-col gap-1 items-center hidden sm:flex">
        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">FLIPS</span>
        <div className="font-mono-space text-lg font-semibold text-slate-200">
          {flips}
        </div>
      </div>

      {/* Timer */}
      <div className="flex items-center gap-2.5 bg-slate-900/60 px-3 py-1.5 rounded-xl border border-slate-800">
        <div className="relative w-9 h-9 flex items-center justify-center">
          <svg className="w-full h-full timer-ring" viewBox="0 0 36 36">
            <path className="text-slate-800" strokeWidth="3.5" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path
              className={`timer-ring-circle ${isEmergency ? 'text-red-500' : 'text-cyan-400'}`}
              strokeWidth="3.5"
              strokeDasharray="100, 100"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <i className="fas fa-clock text-slate-400 text-xs absolute"></i>
        </div>
        <div className={`font-mono-space text-lg font-bold min-w-[50px] ${isEmergency ? 'text-red-500 animate-pulse' : 'text-white'}`}>
          {timeString}
        </div>
      </div>

    </div>
  );
}
