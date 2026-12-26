import React from 'react';
import Square from './Square';
import { Player, SquareValue } from '../types';

interface BoardProps {
  ref?: React.Ref<HTMLDivElement>;
  squares: SquareValue[];
  onClick: (i: number) => void;
  nextPlayer: Player;
  winningLine: number[] | null;
  disabled: boolean;
}

const Board: React.FC<BoardProps> = ({ ref, squares, onClick, nextPlayer, winningLine, disabled }) => (
  <div
    ref={ref}
    tabIndex={-1}
    role="group"
    aria-label="Plansza gry"
    className="focus:outline-hidden grid grid-cols-3 gap-2.5 sm:gap-3 p-2.5 sm:p-3 w-full max-w-[22rem] sm:max-w-[26rem] bg-slate-900/80 rounded-3xl shadow-2xl border border-slate-800"
  >
    {squares.map((square, i) => (
      <Square
        key={i}
        index={i}
        value={square}
        onClick={() => onClick(i)}
        nextPlayer={nextPlayer}
        isWinningSquare={winningLine?.includes(i) ?? false}
        isDimmed={winningLine !== null && !winningLine.includes(i)}
        disabled={disabled || square !== null}
      />
    ))}
  </div>
);

export default Board;
