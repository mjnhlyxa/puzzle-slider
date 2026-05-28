// Re-export all puzzle utilities
export {
  findEmpty,
  isAdjacentToEmpty,
  getMovableTiles,
  isMovable,
  applyMove,
  checkWin,
  isSolvable,
  generateSolvablePuzzle,
  generateSeed,
  SOLVED_BOARD,
} from './shuffle';

export { boardToUrlState, urlStateToBoard } from './encode';
