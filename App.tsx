import React, { useCallback, useEffect, useState } from 'react';
import { RotateCcw, Undo2, Users, Bot, Eraser } from 'lucide-react';
import Board from './components/Board';
import ResultBanner from './components/ResultBanner';
import Scoreboard from './components/Scoreboard';
import { calculateWinner, computerMove, Difficulty, emptyBoard, isDraw, nextPlayer } from './lib/game';
import { usePersistentState } from './lib/usePersistentState';
import { GameMode, GameStatus, Player, Score, SquareValue } from './types';

const CPU_PLAYER: Player = 'O';
const CPU_DELAY_MS = 450;
const EMPTY_SCORE: Score = { X: 0, O: 0, draws: 0 };

const getStatus = (squares: SquareValue[]): GameStatus =>
  calculateWinner(squares).winner ? 'WON' : isDraw(squares) ? 'DRAW' : 'PLAYING';

const App: React.FC = () => {
  const [history, setHistory] = useState<SquareValue[][]>(() => [emptyBoard()]);
  const [mode, setMode] = usePersistentState<GameMode>('kk-mode', 'pvp');
  const [difficulty, setDifficulty] = usePersistentState<Difficulty>('kk-difficulty', 'hard');
  const [score, setScore] = usePersistentState<Score>('kk-score', EMPTY_SCORE);

  const squares = history[history.length - 1];
  const { winner, line } = calculateWinner(squares);
  const status = getStatus(squares);
  const turn = nextPlayer(squares);
  const cpuThinking = mode === 'cpu' && status === 'PLAYING' && turn === CPU_PLAYER;
  const canUndo = status === 'PLAYING' && history.length > 1;

  const play = useCallback(
    (i: number) => {
      if (squares[i] || getStatus(squares) !== 'PLAYING') return;
      const next = squares.slice();
      next[i] = nextPlayer(squares);
      setHistory((h) => [...h, next]);

      const result = calculateWinner(next);
      if (result.winner) {
        const w = result.winner;
        setScore((s) => ({ ...s, [w]: s[w] + 1 }));
      } else if (isDraw(next)) {
        setScore((s) => ({ ...s, draws: s.draws + 1 }));
      }
    },
    [squares, setScore],
  );

  const handleHumanClick = (i: number) => {
    if (!cpuThinking) play(i);
  };

  const newGame = useCallback(() => setHistory([emptyBoard()]), []);

  const undo = useCallback(() => {
    if (!canUndo) return;
    setHistory((h) => {
      // Against the computer, take back the computer's reply as well,
      // so it is the human's turn again.
      const steps = mode === 'cpu' && nextPlayer(h[h.length - 1]) === 'X' ? 2 : 1;
      return h.slice(0, Math.max(1, h.length - steps));
    });
  }, [canUndo, mode]);

  const changeMode = (m: GameMode) => {
    if (m === mode) return;
    setMode(m);
    setScore(EMPTY_SCORE);
    newGame();
  };

  // Computer move
  useEffect(() => {
    if (!cpuThinking) return;
    const t = window.setTimeout(() => {
      const move = computerMove(squares, CPU_PLAYER, difficulty);
      if (move >= 0) play(move);
    }, CPU_DELAY_MS);
    return () => window.clearTimeout(t);
  }, [cpuThinking, squares, difficulty, play]);

  // Keyboard shortcuts: 1–9 place a mark, U / Ctrl+Z undo, N new game
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      const key = e.key.toLowerCase();
      if (/^[1-9]$/.test(key) && !e.ctrlKey) {
        handleHumanClick(Number(key) - 1);
      } else if (key === 'u' || (e.ctrlKey && key === 'z')) {
        e.preventDefault();
        undo();
      } else if (key === 'n' && !e.ctrlKey) {
        newGame();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const statusText =
    status === 'WON'
      ? `Koniec gry: wygrywa ${winner}`
      : status === 'DRAW'
        ? 'Koniec gry: remis'
        : cpuThinking
          ? 'Komputer myśli…'
          : mode === 'cpu'
            ? 'Twój ruch'
            : `Ruch gracza ${turn}`;

  const segBtn = (active: boolean) =>
    `flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
      active ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-slate-200'
    }`;

  const actionBtn =
    'flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 disabled:cursor-not-allowed text-slate-200 rounded-xl font-semibold transition-colors border border-slate-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-400/60';

  return (
    <div className="min-h-dvh bg-[radial-gradient(ellipse_at_top,_#1e1b4b_0%,_#020617_60%)] flex flex-col items-center justify-center px-4 py-8">
      <main className="w-full max-w-[26rem] flex flex-col items-center gap-5">
        <header className="text-center">
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-cyan-300 via-indigo-300 to-rose-300 bg-clip-text text-transparent">
            Kółko i krzyżyk
          </h1>
          <p className="mt-1 text-slate-400 text-sm">Ułóż trzy znaki w linii, aby wygrać</p>
        </header>

        {/* Mode selection */}
        <div className="w-full space-y-2">
          <div className="flex gap-1 p-1 bg-slate-900 rounded-xl border border-slate-800" role="radiogroup" aria-label="Tryb gry">
            <button type="button" role="radio" aria-checked={mode === 'pvp'} className={segBtn(mode === 'pvp')} onClick={() => changeMode('pvp')}>
              <Users className="w-4 h-4" aria-hidden /> 2 graczy
            </button>
            <button type="button" role="radio" aria-checked={mode === 'cpu'} className={segBtn(mode === 'cpu')} onClick={() => changeMode('cpu')}>
              <Bot className="w-4 h-4" aria-hidden /> Z komputerem
            </button>
          </div>
          {mode === 'cpu' && (
            <div className="flex items-center justify-center gap-2 text-sm" role="radiogroup" aria-label="Poziom trudności">
              <span className="text-slate-500">Poziom:</span>
              {(['easy', 'hard'] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  role="radio"
                  aria-checked={difficulty === d}
                  onClick={() => setDifficulty(d)}
                  className={`px-3 py-1 rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    difficulty === d
                      ? 'border-indigo-400 bg-indigo-500/20 text-indigo-200'
                      : 'border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {d === 'easy' ? 'Łatwy' : 'Trudny'}
                </button>
              ))}
            </div>
          )}
        </div>

        <Scoreboard
          score={score}
          activePlayer={status === 'PLAYING' ? turn : null}
          labels={mode === 'cpu' ? { X: 'Ty (X)', O: 'Komputer (O)' } : { X: 'Gracz X', O: 'Gracz O' }}
        />

        <p className="h-6 text-slate-300 font-medium flex items-center gap-2" role="status" aria-live="polite">
          {cpuThinking && <span className="w-2 h-2 rounded-full bg-rose-400 motion-safe:animate-pulse" aria-hidden />}
          {statusText}
        </p>

        <Board
          squares={squares}
          onClick={handleHumanClick}
          nextPlayer={turn}
          winningLine={line}
          disabled={status !== 'PLAYING' || cpuThinking}
        />

        <ResultBanner status={status} winner={winner} mode={mode} onPlayAgain={newGame} />

        <div className="flex gap-3 w-full">
          <button type="button" onClick={undo} disabled={!canUndo || cpuThinking} className={actionBtn} title="Cofnij ruch (U)">
            <Undo2 className="w-4 h-4" aria-hidden /> Cofnij
          </button>
          <button type="button" onClick={newGame} className={actionBtn} title="Nowa gra (N)">
            <RotateCcw className="w-4 h-4" aria-hidden /> Nowa gra
          </button>
        </div>

        <footer className="flex flex-col items-center gap-2 text-xs text-slate-500">
          <button
            type="button"
            onClick={() => setScore(EMPTY_SCORE)}
            className="flex items-center gap-1.5 hover:text-slate-300 transition-colors focus-visible:outline-none focus-visible:underline"
          >
            <Eraser className="w-3.5 h-3.5" aria-hidden /> Wyzeruj wynik
          </button>
          <p className="hidden sm:block">
            Skróty: <kbd className="kbd">1</kbd>–<kbd className="kbd">9</kbd> ruch, <kbd className="kbd">U</kbd> cofnij,{' '}
            <kbd className="kbd">N</kbd> nowa gra
          </p>
        </footer>
      </main>
    </div>
  );
};

export default App;
