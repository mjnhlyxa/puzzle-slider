'use client';

import React, { useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { GameBoard } from '@/components/game';
import { ToastProvider, Toast } from '@/components/ui';
import { urlStateToBoard } from '@/lib/puzzle';
import type { Board } from '@/types';

function GameContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const stateParam = searchParams.get('state');
  const shuffleParam = searchParams.get('shuffle');

  const [initialBoard, setInitialBoard] = React.useState<Board | undefined>(undefined);
  const [isSharedChallenge, setIsSharedChallenge] = React.useState(false);
  const [boardSeed] = React.useState<string>('');
  const [toast, setToast] = React.useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  useEffect(() => {
    if (stateParam) {
      const decoded = urlStateToBoard(stateParam);
      if (decoded) {
        setInitialBoard(decoded);
        setIsSharedChallenge(true);
      } else {
        setToast({ message: 'Invalid puzzle link. Starting new game.', type: 'error' });
        router.replace('/game');
      }
    }
  }, [stateParam, router]);

  return (
    <>
      {/* Header */}
      <header className="w-full max-w-[400px] mx-auto flex items-center justify-between py-4 px-2">
        <button
          onClick={() => router.push('/')}
          className="h-8 px-3 flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors text-[13px]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="font-heading font-semibold text-[18px] text-text-primary">PUZZLE</h1>
        <button
          onClick={() => {
            const url = window.location.href;
            navigator.clipboard.writeText(url);
            setToast({ message: 'Challenge link copied!', type: 'success' });
          }}
          className="h-8 px-3 flex items-center gap-1.5 text-text-secondary hover:text-text-primary transition-colors text-[13px]"
          disabled={isSharedChallenge}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
            <polyline points="16 6 12 2 8 6" />
            <line x1="12" y1="2" x2="12" y2="15" />
          </svg>
        </button>
      </header>

      {/* Game Board */}
      <GameBoard
        initialBoard={initialBoard}
        isSharedChallenge={isSharedChallenge}
        boardSeed={boardSeed || undefined}
      />

      {/* Toast notifications */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}

export default function GamePage() {
  return (
    <main className="min-h-screen flex flex-col items-center px-4">
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-text-tertiary">Loading...</div>
        </div>
      }>
        <GameContent />
      </Suspense>
    </main>
  );
}
