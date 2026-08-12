import React from 'react';

export default function MessageBox({ message }) {
  if (!message) return null;

  const isCombo = message.isCombo;

  return (
    <div
      className={`fixed top-24 left-1/2 -translate-x-1/2 font-bold px-5 py-2.5 rounded-full border z-50 pointer-events-none transition-all duration-300 flex items-center gap-2 ${
        isCombo
          ? 'bg-gradient-to-r from-amber-500 to-pink-500 text-white font-extrabold px-6 py-3 border-yellow-300 shadow-[0_0_30px_rgba(245,158,11,0.8)] scale-110'
          : 'bg-slate-900/90 text-white border-cyan-500/50 shadow-[0_0_20px_rgba(0,240,255,0.4)]'
      }`}
    >
      <i className={`fas ${isCombo ? 'fa-fire text-yellow-200' : 'fa-bolt text-amber-400'}`}></i>
      <span>{message.text}</span>
    </div>
  );
}
