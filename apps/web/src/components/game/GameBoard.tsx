import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Button } from '@/components/ui';
import { generateSolvablePuzzle, generateSeed, applyMove, checkWin, getMovableTiles, SOLVED_BOARD } from '@/lib/puzzle';
import type { Board, Position, GameState } from '@/types';
import { PuzzleGrid } from './Tile';
import { WinModal } from './WinModal';
import { useToast } from '@/components/ui';
import { saveGameStats } from '@/lib/player';

interface GameBoardProps {
  initialBoard?: Board;
  isSharedChallenge?: boolean;
  boardSeed?: string;
}

export function GameBoard({ initialBoard, isSharedChallenge = false, boardSeed }: GameBoardProps) {
  const [board, setBoard] = useState<Board>(() => {
    if (initialBoard) return initialBoard;
    return generateSolvablePuzzle(boardSeed);
  });
  const [moves, setMoves] = useState(0);
  const [time, setTime] = useState(0);
  const [status, setStatus] = useState<GameState['status']('idle');
  const [showWinModal, setShowWinModal] = useState(false);
  const [seed] = useState(boardSeed || generateSeed());
  const [showGiveUp, setShowGiveUp] = useState(false);
  const { showToast } = useToast();

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const hasStartedTimer = useRef(false);

  const movableTiles = getMovableTiles(board);

  // Timer management
  useEffect(() => {
    if (status === 'playing' && !hasStartedTimer.current) {
      hasStartedTimer.current = true;
      timerRef.current = setInterval(() => {
        setTime((t) => t + 1);
      }, 1000);
    }
    if (status !== 'playing') {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status]);

  const handleTileClick = useCallback(
    (row: number, col: number) => {
      if (status === 'won') return;

      const newBoard = applyMove(board, row, col);
      setBoard(newBoard);
      const newMoves = moves + 1;
      setMoves(newMoves);

      if (checkWin(newBoard)) {
        setStatus('won');
        setShowWinModal(true);
        saveGameStats(newMoves);
      } else {
        setStatus('playing');
      }
    },
    [board, moves, status]
  );

  const handleShuffle = useCallback(() => {
    const newBoard = generateSolvablePuzzle();
    setBoard(newBoard);
    setMoves(0);
    setTime(0);
    setStatus('idle');
    hasStartedTimer.current = false;
    if (timerRef.current) clearInterval(timerRef.current);
  }, []);

  const handleGiveUp = () => {
    setShowGiveUp(true);
  };

  const handleGiveUpConfirm = () => {
    setShowGiveUp(false);
    setStatus('idle');
    if (timerRef.current) clearInterval(timerRef.current);
    // Return to lobby via redirect
    window.location.href = '/';
  };

  const handleGiveUpCancel = () => {
    setShowGiveUp(false);
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleWinModalClose = () => {
    setShowWinModal(false);
    handleShuffle();
  };

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Stats bar */}
      <div className="flex justify-center gap-8 px-4 py-3 bg-bg-surface rounded-lg font-mono text-[15px] text-text-secondary min-w-[280px]">
        <span className="flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
          {moves} moves
        </span>
        <span className="flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {formatTime(time)}
        </span>
      </div>

      {/* Shared challenge banner */}
      {isSharedChallenge && (
        <div className="w-full max-w-[360px] px-4 py-2.5 bg-warning/15 border border-warning rounded-lg text-center text-sm text-warning font-medium">
          🎯 Shared Challenge! Solve this puzzle.
        </div>
      )}

      {/* Board grid */}
      <PuzzleGrid
        board={board}
        onTileClick={handleTileClick}
        movableTiles={movableTiles}
        gridSize={360}
        onMoveComplete={() => {
          // Animation callback if needed
        }}
      />

      {/* Controls */}
      <div className="flex gap-3 w-full max-w-[360px]">
        <Button variant="secondary" onClick={handleShuffle} className="flex-1">
          Shuffle
        </Button>
        {!isSharedChallenge && (
          <Button variant="danger" onClick={handleGiveUp} className="flex-1">
            Give Up
          </Button>
        )}
      </div>

      {/* Give Up Confirmation Modal */}
      {showGiveUp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
          onClick={handleGiveUpCancel}
        >
          <div
            className="relative w-full max-w-[320px] bg-bg-surface rounded-lg p-6 animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold font-heading text-text-primary mb-2">
              Give Up?
            </h2>
            <p className="text-sm text-text-secondary mb-6">
              Your progress will be lost and this attempt won't count.
            </p>
            <div className="flex gap-3">
              <Button variant="ghost" onClick={handleGiveUpCancel} className="flex-1">
                Cancel
              </Button>
              <Button variant="danger" onClick={handleGiveUpConfirm} className="flex-1">
                Give Up
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Win Modal */}
      {showWinModal && (
        <WinModal
          moves={moves}
          time={time}
          boardSeed={seed}
          isOpen={showWinModal}
          onClose={handleWinModalClose}
        />
      )}
    </div>
  );
}
