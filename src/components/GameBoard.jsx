import React from 'react';
import TileCard from './TileCard';

export default function GameBoard({ cards, onCardClick, gridSize }) {
  let gridColsClass = "grid-cols-4";
  if (gridSize === '4x3') {
    gridColsClass = "grid-cols-3 sm:grid-cols-4";
  } else if (gridSize === '4x5') {
    gridColsClass = "grid-cols-4 sm:grid-cols-5";
  }

  return (
    <div className={`grid ${gridColsClass} gap-2.5 sm:gap-3.5 p-2 sm:p-3 rounded-2xl min-h-[360px] sm:min-h-[420px] bg-slate-900/40 border border-slate-800/80 transition-all`}>
      {cards.map((card) => (
        <TileCard
          key={card.id}
          card={card}
          onClick={(e) => onCardClick(card, e)}
        />
      ))}
    </div>
  );
}
