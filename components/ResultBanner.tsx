import React, { useEffect, useRef } from 'react';
import { Trophy, Handshake, RotateCcw, Bot } from 'lucide-react';
import { GameMode, GameStatus, Player } from '../types';

interface ResultBannerProps {
  status: GameStatus;
  winner: Player | null;
  mode: GameMode;
  onPlayAgain: () => void;
}

/**
 * Shown under the board when a game ends. Unlike a full-screen modal it keeps
 * the final board visible, so players can see how the game was won.
 */
const ResultBanner: React.FC<ResultBannerProps> = ({ status, winner, mode, onPlayAgain }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (status !== 'PLAYING') buttonRef.current?.focus();
  }, [status]);

  if (status === 'PLAYING') return null;

  const cpuWon = mode === 'cpu' && winner === 'O';
  const title =
    status === 'DRAW' ? 'Remis!' : cpuWon ? 'Komputer wygrywa' : mode === 'cpu' ? 'Wygrałeś!' : `Wygrywa ${winner}!`;
  const subtitle =
    status === 'DRAW'
      ? 'Nikt nie dał się pokonać. Spróbujcie jeszcze raz.'
      : cpuWon
        ? 'Tym razem się nie udało. Spróbuj ponownie!'
        : 'Gratulacje, świetna gra!';

  const Icon = status === 'DRAW' ? Handshake : cpuWon ? Bot : Trophy;
  const accent =
    status === 'DRAW'
      ? 'text-slate-300 bg-slate-700/50'
      : winner === 'X'
        ? 'text-cyan-300 bg-cyan-500/15'
        : 'text-rose-300 bg-rose-500/15';

  return (
    <div className="w-full max-w-[26rem] motion-safe:animate-rise flex flex-wrap sm:flex-nowrap items-center gap-4 p-4 rounded-2xl bg-slate-800/90 border border-slate-700 shadow-xl">
      <div className={`p-3 rounded-xl shrink-0 ${accent}`}>
        <Icon className="w-7 h-7" aria-hidden />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-lg font-bold text-white leading-tight">{title}</p>
        <p className="text-sm text-slate-400">{subtitle}</p>
      </div>
      <button
        ref={buttonRef}
        type="button"
        onClick={onPlayAgain}
        className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold transition-all shadow-lg active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/60"
      >
        <RotateCcw className="w-4 h-4" aria-hidden />
        Jeszcze raz
      </button>
    </div>
  );
};

export default ResultBanner;
