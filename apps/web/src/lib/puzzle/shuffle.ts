import type { Board, Position } from '@/types';

// Solved state for reference
export const SOLVED_BOARD: Board = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 0],
];

// Find empty position
export function findEmpty(board: Board): Position {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) return { row: r, col: c };
    }
  }
  return { row: 3, col: 3 };
}

// Check if a position is adjacent to the empty space
export function isAdjacentToEmpty(board: Board, row: number, col: number): boolean {
  const empty = findEmpty(board);
  const rowDiff = Math.abs(row - empty.row);
  const colDiff = Math.abs(col - empty.col);
  return (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);
}

// Return all positions adjacent to empty (movable tiles)
export function getMovableTiles(board: Board): Position[] {
  const empty = findEmpty(board);
  const positions: Position[] = [];
  const directions = [
    { dr: -1, dc: 0 },
    { dr: 1, dc: 0 },
    { dr: 0, dc: -1 },
    { dr: 0, dc: 1 },
  ];

  for (const { dr, dc } of directions) {
    const nr = empty.row + dr;
    const nc = empty.col + dc;
    if (nr >= 0 && nr < 4 && nc >= 0 && nc < 4) {
      positions.push({ row: nr, col: nc });
    }
  }
  return positions;
}

// Check if a position is movable
export function isMovable(board: Board, row: number, col: number): boolean {
  return isAdjacentToEmpty(board, row, col);
}

// Apply a move — swap tile with empty space
export function applyMove(board: Board, row: number, col: number): Board {
  if (!isAdjacentToEmpty(board, row, col)) return board;
  const newBoard = board.map((r) => [...r]);
  const empty = findEmpty(board);
  newBoard[empty.row][empty.col] = newBoard[row][col];
  newBoard[row][col] = 0;
  return newBoard;
}

// Check if board is in solved state
export function checkWin(board: Board): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (r === 3 && c === 3) {
        if (board[r][c] !== 0) return false;
      } else {
        if (board[r][c] !== r * 4 + c + 1) return false;
      }
    }
  }
  return true;
}

// Count inversions for parity check
function countInversions(board: Board): number {
  const flat = board.flat().filter((n) => n !== 0);
  let inversions = 0;
  for (let i = 0; i < flat.length; i++) {
    for (let j = i + 1; j < flat.length; j++) {
      if (flat[i] > flat[j]) inversions++;
    }
  }
  return inversions;
}

// Check if a puzzle configuration is solvable
// 15-puzzle solvability: sum of inversions + row of blank from bottom must be even
export function isSolvable(board: Board): boolean {
  const inversions = countInversions(board);
  const blank = findEmpty(board);
  // Row from bottom (1-indexed from bottom, so row 4 = 1, row 1 = 4)
  const blankRowFromBottom = 4 - blank.row;
  return (inversions + blankRowFromBottom) % 2 === 0;
}

// Fisher-Yates shuffle for an array
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Generate a solvable shuffled puzzle
export function generateSolvablePuzzle(seed?: string): Board {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];

  let shuffled: number[];
  if (seed) {
    // Seeded shuffle using simple pseudo-random
    let s = hashCode(seed);
    shuffled = nums.map((n) => {
      s = (s * 1103515245 + 12345) & 0x7fffffff;
      return s;
    });
    shuffled = shuffled.map((n) => nums[n % nums.length]);
    // Fisher-Yates with seeded random
    for (let i = nums.length - 1; i > 0; i--) {
      const j = Math.floor((s / 0x7fffffff) * (i + 1));
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    shuffled = [...nums];
  } else {
    shuffled = shuffleArray(nums);
  }

  // Convert to 4x4 board
  const board: Board = [];
  for (let r = 0; r < 4; r++) {
    board.push(shuffled.slice(r * 4, (r + 1) * 4));
  }

  // Ensure it's solvable, if not shuffle again
  if (!isSolvable(board)) {
    // Swap any two non-empty tiles to fix parity
    const flat = board.flat();
    const nonZero = flat.map((v, i) => ({ v, i })).filter(({ v }) => v !== 0);
    [flat[nonZero[0].i], flat[nonZero[1].i]] = [flat[nonZero[1].i], flat[nonZero[0].i]];
    for (let r = 0; r < 4; r++) {
      board[r] = flat.slice(r * 4, (r + 1) * 4);
    }
  }

  return board;
}

// Simple hash for seed
function hashCode(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

// Generate a seed string
export function generateSeed(): string {
  return Math.random().toString(36).substring(2, 10);
}
