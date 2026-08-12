import React, { useState, useRef } from 'react';

export default function TileCard({ card, onClick }) {
  const { iconClass, label, color, isFlipped, isMatched, isWrong } = card;
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState([]);

  // Dynamic 3D tilt on hover
  const handleMouseMove = (e) => {
    if (isFlipped || isMatched || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setTilt({
      x: (y / (rect.height / 2)) * -12,
      y: (x / (rect.width / 2)) * 12
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsPressed(false);
  };

  const handleClick = (e) => {
    if (isFlipped || isMatched) return;

    // Trigger press feedback
    setIsPressed(true);
    setTimeout(() => setIsPressed(false), 200);

    // Create expanding ripple effect inside card
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const rippleX = e.clientX - rect.left;
      const rippleY = e.clientY - rect.top;
      const newRipple = { id: Date.now(), x: rippleX, y: rippleY };
      setRipples((prev) => [...prev, newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);
    }

    onClick(e);
  };

  return (
    <div
      ref={cardRef}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={() => !isFlipped && setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      className={`tile-card aspect-square w-full cursor-pointer select-none relative ${
        isFlipped ? 'is-flipped' : ''
      } ${isMatched ? 'matched' : ''} ${isWrong ? 'wrong' : ''}`}
    >
      <div
        className={`tile-card-inner relative w-full h-full rounded-2xl transition-all duration-300 ${
          isPressed ? 'scale-90 shadow-[0_0_25px_rgba(0,240,255,0.8)]' : ''
        }`}
        style={{
          transform: isFlipped
            ? 'rotateY(180deg)'
            : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${isPressed ? 'scale(0.92)' : 'scale(1)'}`
        }}
      >
        {/* Front Face (ISTE Photo + Click Ripples) */}
        <div className="card-face card-front flex flex-col justify-center items-center p-2 relative overflow-hidden border border-cyan-500/40 shadow-[0_4px_20px_rgba(0,0,0,0.6)] hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all">
          
          {/* Click Ripples */}
          {ripples.map((r) => (
            <span
              key={r.id}
              className="absolute rounded-full bg-cyan-400/40 pointer-events-none animate-ping"
              style={{
                left: r.x - 20,
                top: r.y - 20,
                width: 40,
                height: 40
              }}
            />
          ))}

          {/* ISTE Logo Avatar Container */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-slate-950/90 p-1.5 border border-cyan-500/50 shadow-[0_0_15px_rgba(0,240,255,0.3)] flex items-center justify-center overflow-hidden transition-transform duration-300 hover:scale-110">
            <img src="/pics/istelogo.jpg" alt="ISTE Logo" className="w-full h-full object-cover rounded-xl" />
          </div>

          <div className="flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-full bg-slate-950/70 border border-cyan-500/30">
            <i className="fas fa-lock text-[9px] text-cyan-400"></i>
            <span className="text-[10px] font-bold text-cyan-300 tracking-wider">FLIP</span>
          </div>
        </div>

        {/* Back Face (Tech Stack Photo / Brand Badge) */}
        <div
          className="card-face card-back flex flex-col justify-center items-center p-2 relative overflow-hidden border shadow-xl"
          style={{
            background: `radial-gradient(circle at center, ${color}35 0%, #0b0f19 85%)`,
            borderColor: `${color}80`,
            boxShadow: `0 0 25px ${color}40`
          }}
        >
          <div
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center text-3xl sm:text-4xl transition-transform duration-300 transform hover:scale-110"
            style={{
              filter: `drop-shadow(0 0 15px ${color})`
            }}
          >
            <i className={iconClass}></i>
          </div>

          <span
            className="text-[10px] sm:text-xs font-black tracking-wider uppercase mt-1 px-2.5 py-0.5 rounded-lg bg-slate-950/80 border border-slate-700/80 shadow-md"
            style={{ color: color }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}
