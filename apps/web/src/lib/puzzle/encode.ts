import type { Board } from '@/types';

// Encode board state to URL-safe string
export function boardToUrlState(board: Board): string {
  const flat = board
    .flat()
    .map((n) => (n === 0 ? '.' : String(n)))
    .join('');
  if (typeof window !== 'undefined') {
    return btoa(flat);
  }
  return Buffer.from(flat).toString('base64');
}

// Decode URL-safe string to board
export function urlStateToBoard(encoded: string): Board | null {
  try {
    const flat = typeof window !== 'undefined' ? atob(encoded) : Buffer.from(encoded, 'base64').toString();
    if (flat.length !== 16) return null;

    const board: Board = [];
    for (let i = 0; i < 4; i++) {
      const rowChars = flat.slice(i * 4, (i + 1) * 4);
      const row = rowChars.split('').map((c) => (c === '.' ? 0 : parseInt(c, 10)));
      if (row.some((n) => isNaN(n) || n < 0 || n > 15)) return null;
      board.push(row as Board[number][]);
    }
    return board;
  } catch {
    return null;
  }
}
