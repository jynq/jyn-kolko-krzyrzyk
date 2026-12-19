import React from 'react';
import { Player, Score } from '../types';

interface ScoreboardProps {
  score: Score;
  /** Player whose turn it is, or null when the game is over. */
  activePlayer: Player | null;
  labels: Record<Player, string>;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ score, activePlayer, labels }) => {
  const card = (player: Player) => {
    const active = activePlayer === player;
    const color = player === 'X' ? 'text-cyan-300' : 'text-rose-300';
    const ring = player === 'X' ? 'border-cyan-400/70 bg-cyan-500/10' : 'border-rose-400/70 bg-rose-500/10';
    return (
      <div
        className={`flex-1 rounded-xl border px-3 py-2 text-center transition-all duration-300 ${
          active ? `${ring} shadow-lg` : 'border-slate-800 bg-slate-900'
        }`}
        aria-current={active ? 'true' : undefined}
      >
        <p className={`text-xs font-semibold truncate ${active ? color : 'text-slate-500'}`}>{labels[player]}</p>
        <p className={`text-2xl font-black tabular-nums ${color}`}>{score[player]}</p>
      </div>
    );
  };

  return (
    <div className="w-full flex gap-2" aria-label="Wynik">
      {card('X')}
      <div className="w-20 rounded-xl border border-slate-800 bg-slate-900 px-2 py-2 text-center">
        <p className="text-xs font-semibold text-slate-500">Remisy</p>
        <p className="text-2xl font-black tabular-nums text-slate-300">{score.draws}</p>
      </div>
      {card('O')}
    </div>
  );
};

export default Scoreboard;
