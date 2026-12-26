import React from 'react';
import { X, Circle } from 'lucide-react';
import { Player, SquareValue } from '../types';

interface SquareProps {
  index: number;
  value: SquareValue;
  onClick: () => void;
  nextPlayer: Player;
  isWinningSquare: boolean;
  isDimmed: boolean;
  disabled: boolean;
}

const Mark: React.FC<{ player: Player; className?: string }> = ({ player, className = '' }) =>
  player === 'X' ? (
    <X className={`w-3/5 h-3/5 text-cyan-400 ${className}`} strokeWidth={2.75} aria-hidden />
  ) : (
    <Circle className={`w-1/2 h-1/2 text-rose-400 ${className}`} strokeWidth={3} aria-hidden />
  );

const Square: React.FC<SquareProps> = ({
  index,
  value,
  onClick,
  nextPlayer,
  isWinningSquare,
  isDimmed,
  disabled,
}) => {
  const row = Math.floor(index / 3) + 1;
  const col = (index % 3) + 1;
  const label = `Pole ${index + 1} (wiersz ${row}, kolumna ${col}): ${
    value ? `zajęte przez ${value}` : 'puste'
  }`;

  return (
    <button
      type="button"
      className={`
        group relative aspect-square w-full rounded-2xl border-2
        flex items-center justify-center
        transition-all duration-200
        focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-indigo-400/60
        ${
          isWinningSquare
            ? 'border-emerald-400 bg-emerald-500/15 shadow-[0_0_24px_rgba(52,211,153,0.45)]'
            : 'border-slate-700/80 bg-slate-800/80 shadow-md'
        }
        ${!disabled ? 'cursor-pointer hover:bg-slate-700/80 hover:border-slate-600 active:scale-95' : 'cursor-default'}
        ${isDimmed ? 'opacity-40' : ''}
      `}
      onClick={onClick}
      aria-disabled={disabled}
      aria-label={label}
    >
      {value ? (
        <Mark player={value} className={`motion-safe:animate-pop ${isWinningSquare ? 'scale-110' : ''}`} />
      ) : (
        !disabled && (
          <Mark
            player={nextPlayer}
            className="opacity-0 group-hover:opacity-25 group-focus-visible:opacity-25 transition-opacity"
          />
        )
      )}
      <span className="absolute top-1.5 left-2 text-[10px] font-semibold text-slate-600 select-none" aria-hidden>
        {index + 1}
      </span>
    </button>
  );
};

export default Square;
