'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card } from '@/components/ui';
import { fetchLeaderboard } from '@/lib/api';
import type { LeaderboardEntry } from '@/types';

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function LeaderboardPage() {
  const router = useRouter();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchLeaderboard()
      .then((data) => {
        setEntries(data.entries || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Could not load leaderboard. Please try again.');
        setLoading(false);
      });
  }, []);

  const top3 = entries.slice(0, 3);
  const rest = entries.slice(3);

  return (
    <main className="min-h-screen flex flex-col px-4 py-6 max-w-[480px] mx-auto gap-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <button
          onClick={() => router.push('/')}
          className="h-8 px-3 flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors text-[13px]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <h1 className="font-heading font-semibold text-[18px] text-text-primary">LEADERBOARD</h1>
        <Button variant="primary" size="sm" onClick={() => router.push('/game')}>
          Play
        </Button>
      </header>

      {/* Content */}
      {loading ? (
        <div className="flex flex-col gap-4">
          {/* Skeleton podium */}
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="skeleton h-32 rounded-lg" />
            ))}
          </div>
          {/* Skeleton list */}
          <div className="flex flex-col gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="skeleton h-12 rounded-lg" />
            ))}
          </div>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-text-secondary mb-4">{error}</p>
          <Button variant="secondary" onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-12 flex flex-col items-center gap-4">
          <div className="text-5xl opacity-40">🏆</div>
          <p className="text-text-secondary text-[15px]">No scores yet!</p>
          <p className="text-text-tertiary text-sm">
            Complete your first puzzle to appear here.
          </p>
          <Button variant="primary" onClick={() => router.push('/game')}>
            Play Now
          </Button>
        </div>
      ) : (
        <>
          {/* Podium */}
          {top3.length > 0 && (
            <div className="grid grid-cols-3 gap-3">
              {top3.map((entry, i) => {
                const ranks = ['🥈', '🏆', '🥉'];
                const borderColors = ['border-silver', 'border-amber-400', 'border-amber-700'];
                return (
                  <div
                    key={entry.id || i}
                    className={`bg-bg-surface rounded-lg p-4 flex flex-col items-center gap-2 border-2 ${borderColors[i]}`}
                  >
                    <div className="text-2xl">{ranks[i]}</div>
                    <div className="text-[14px] font-semibold text-text-primary text-center truncate w-full max-w-[100px]">
                      {entry.player_name}
                    </div>
                    <div className="text-[12px] font-mono text-text-secondary text-center">
                      <div>{entry.moves} moves</div>
                      <div>{formatTime(entry.time)}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Rest of list */}
          <div className="flex flex-col gap-2">
            {rest.map((entry, i) => (
              <div
                key={entry.id || i + 3}
                className="flex items-center gap-3 p-3 bg-bg-surface rounded-lg text-[14px]"
              >
                <span className="font-mono font-semibold text-text-tertiary w-6 text-center">
                  {i + 4}
                </span>
                <span className="flex-1 text-text-primary truncate">
                  {entry.player_name}
                </span>
                <span className="font-mono text-text-secondary text-[13px]">
                  {entry.moves} moves
                </span>
                <span className="font-mono text-text-tertiary text-[13px]">
                  {formatTime(entry.time)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
