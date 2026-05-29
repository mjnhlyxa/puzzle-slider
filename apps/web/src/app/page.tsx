'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { SOLVED_BOARD } from '@/lib/puzzle/shuffle';
import type { GameStats } from '@/lib/player';
import { getGameStats } from '@/lib/player';

export default function HomePage() {
  const [stats, setStats] = useState<GameStats>({ bestMoves: null, gamesPlayed: 0 });

  useEffect(() => {
    setStats(getGameStats());
  }, []);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 gap-10">
      {/* Logo */}
      <div className="text-center">
        <h1 className="font-heading text-4xl font-bold text-text-primary">
          15<span className="text-primary">PUZZLE</span>
        </h1>
        <p className="text-text-tertiary text-sm mt-2">Classic sliding tile game</p>
      </div>

      {/* Mini solved grid preview */}
      <div
        className="rounded-lg p-2 grid grid-cols-4 gap-1"
        style={{ width: 200, height: 200, background: 'var(--board-bg)' }}
      >
        {SOLVED_BOARD.map((row, r) =>
          row.map((val, c) =>
            val === 0 ? (
              <div
                key={`${r}-${c}`}
                className="rounded-sm flex items-center justify-center border-2 border-dashed"
                style={{ borderColor: 'var(--tile-empty-border)', background: 'transparent' }}
              />
            ) : (
              <div
                key={`${r}-${c}`}
                className="rounded-sm flex items-center justify-center bg-tile-bg text-white text-sm font-bold"
              >
                {val}
              </div>
            )
          )
        )}
      </div>

      {/* Action buttons */}
      <div className="flex flex-col gap-3 w-full max-w-[280px]">
        <Link href="/game">
          <Button variant="primary" size="lg" className="w-full">
            NEW GAME
          </Button>
        </Link>
        <Link href="/game?shuffle=true">
          <Button variant="secondary" size="md" className="w-full">
            Shuffle
          </Button>
        </Link>
      </div>

      {/* Stats footer */}
      <div className="text-center text-[14px] text-text-tertiary flex gap-4">
        <span>
          Best:{' '}
          <span className="text-text-secondary font-mono">
            {stats.bestMoves !== null ? `${stats.bestMoves} moves` : '--'}
          </span>
        </span>
        <span>
          Games:{' '}
          <span className="text-text-secondary font-mono">
            {stats.gamesPlayed}
          </span>
        </span>
      </div>

      {/* Leaderboard link */}
      <Link href="/leaderboard">
        <Button variant="ghost" size="sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
          </svg>
          Leaderboard
        </Button>
      </Link>
    </main>
  );
}
