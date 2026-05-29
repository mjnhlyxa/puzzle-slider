import React, { useState } from 'react';
import { Button, Input } from '@/components/ui';
import { submitScore } from '@/lib/api';
import { getPlayerName, setPlayerName } from '@/lib/player';

interface WinModalProps {
  isOpen: boolean;
  moves: number;
  time: number;
  boardSeed: string;
  onClose: () => void;
}

export function WinModal({ isOpen, moves, time, boardSeed, onClose }: WinModalProps) {
  const [name, setName] = useState(getPlayerName());
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [rank, setRank] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    const playerName = name.trim() || 'Anonymous';
    setPlayerName(playerName);

    try {
      const res = await submitScore({
        player_name: playerName,
        moves,
        time,
        board_seed: boardSeed,
      });
      setRank(res.rank);
      setSubmitted(true);
    } catch {
      setError('Failed to submit score. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      // Toast would show here
    });
  };

  const handleNewPuzzle = () => {
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="relative w-full max-w-[360px] bg-bg-surface rounded-lg animate-scaleIn overflow-hidden"
        style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
      >
        {/* Confetti decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-sm"
              style={{
                left: `${10 + (i % 4) * 25}%`,
                top: `${20 + Math.floor(i / 4) * 30}%`,
                background: ['#fbbf24', '#3b82f6', '#10b981', '#ef4444'][i % 4],
                transform: `rotate(${i * 30}deg)`,
                animation: `confetti 2s ease-out forwards`,
                animationDelay: `${i * 0.1}s`,
                opacity: 0.7,
              }}
            />
          ))}
        </div>

        {/* Close button */}
        <button
          className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-text-tertiary hover:text-text-primary hover:bg-bg-elevated transition-colors z-10"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Header */}
        <div className="relative text-center pt-8 pb-4 px-6">
          <div className="text-3xl mb-2">🎉 🎊 🎉</div>
          <h2 className="text-[28px] font-heading font-bold text-success">Puzzle Solved!</h2>
        </div>

        {/* Stats */}
        <div className="text-center text-[18px] text-text-secondary pb-$4 px-6">
          {moves} moves • {formatTime(time)}
        </div>

        {/* Form */}
        <div className="p-6 pt-4 flex flex-col gap-4">
          {!submitted ? (
            <>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] text-text-tertiary">Your name (optional)</label>
                <Input
                  placeholder="Anonymous"
                  maxLength={30}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {error && (
                <p className="text-[13px] text-error">{error}</p>
              )}

              <Button
                variant="primary"
                onClick={handleSubmit}
                loading={loading}
                className="w-full"
              >
                Submit Score
              </Button>

              <Button
                variant="secondary"
                onClick={handleCopyLink}
                className="w-full"
              >
                Copy Challenge Link
              </Button>
            </>
          ) : (
            <div className="text-center">
              {rank !== null && (
                <p className="text-[16px] text-text-secondary mb-2">
                  You ranked <span className="font-bold text-warning">#{rank}</span> on the leaderboard!
                </p>
              )}
            </div>
          )}

          <Button variant="ghost" onClick={handleNewPuzzle} className="w-full">
            New Puzzle
          </Button>
        </div>
      </div>
    </div>
  );
}
