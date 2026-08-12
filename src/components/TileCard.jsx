import React from 'react';

export default function TileCard({ card, onClick }) {
  const { iconClass, label, color, isFlipped, isMatched, isWrong } = card;

  return (
    <div
      onClick={onClick}
      className={`tile-card aspect-square w-full cursor-pointer select-none ${isFlipped ? 'is-flipped' : ''} ${isMatched ? 'matched' : ''} ${isWrong ? 'wrong' : ''}`}
    >
      <div className="tile-card-inner">
        {/* Front Face (ISTE Logo Photo) */}
        <div className="card-face card-front flex flex-col justify-center items-center p-2">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-slate-950/80 p-1 border border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.25)] flex items-center justify-center overflow-hidden">
            <img src="/pics/istelogo.jpg" alt="ISTE Logo" className="w-full h-full object-cover rounded-full" />
          </div>
          <span className="text-[10px] sm:text-xs font-semibold text-cyan-400/80 mt-1 tracking-wider uppercase">ISTE</span>
        </div>

        {/* Back Face (Tech Stack Photo / Brand Badge) */}
        <div
          className="card-face card-back flex flex-col justify-center items-center p-2 relative overflow-hidden"
          style={{
            background: `radial-gradient(circle at center, ${color}25 0%, #0f172a 85%)`,
            borderColor: `${color}60`
          }}
        >
          <div
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl transition-transform duration-300 transform hover:scale-110"
            style={{
              filter: `drop-shadow(0 0 12px ${color}80)`
            }}
          >
            <i className={iconClass}></i>
          </div>

          <span
            className="text-[10px] sm:text-xs font-extrabold tracking-wider uppercase mt-1 px-2 py-0.5 rounded-md bg-slate-950/70 border border-slate-700/60 text-slate-200"
            style={{ color: color }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
