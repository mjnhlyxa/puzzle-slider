import { v4 as uuidv4 } from 'uuid';

export function getOrCreatePlayerId(): string {
  if (typeof window === 'undefined') return '';
  let id = localStorage.getItem('playerId');
  if (!id) {
    id = uuidv4();
    localStorage.setItem('playerId', id);
  }
  return id;
}

export function getPlayerName(): string {
  if (typeof window === 'undefined') return 'Anonymous';
  return localStorage.getItem('playerName') || 'Anonymous';
}

export function setPlayerName(name: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('playerName', name.trim() || 'Anonymous');
}

export interface GameStats {
  bestMoves: number | null;
  gamesPlayed: number;
}

export function getGameStats(): GameStats {
  if (typeof window === 'undefined') return { bestMoves: null, gamesPlayed: 0 };
  const best = localStorage.getItem('puzzleSlider_bestMoves');
  const played = localStorage.getItem('puzzleSlider_gamesPlayed');
  return {
    bestMoves: best ? parseInt(best, 10) : null,
    gamesPlayed: played ? parseInt(played, 10) : 0,
  };
}

export function saveGameStats(moves: number): void {
  if (typeof window === 'undefined') return;
  const stats = getGameStats();
  const newGamesPlayed = stats.gamesPlayed + 1;
  const newBestMoves =
    stats.bestMoves === null ? moves : Math.min(stats.bestMoves, moves);

  localStorage.setItem('puzzleSlider_gamesPlayed', String(newGamesPlayed));
  localStorage.setItem('puzzleSlider_bestMoves', String(newBestMoves));
}
