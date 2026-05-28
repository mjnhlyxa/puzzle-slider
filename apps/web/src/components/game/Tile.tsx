import React, { useMemo } from 'react';
import type { Board, Position } from '@/types';
import { getMovableTiles } from '@/lib/puzzle';

interface TileProps {
  value: number;
  row: number;
  col: number;
  isMovable: boolean;
  onClick: (row: number, col: number) => void;
  size?: number;
}

export function Tile({ value, row, col, isMovable, onClick, size = 80 }: TileProps) {
  const handleClick = () => {
    if (isMovable) {
      onClick(row, col);
    }
  };

  // Calculate pixel offset for smooth slide animation
  const tileStyle: React.CSSProperties = {
    width: size,
    height: size,
    fontSize: size * 0.3,
  };

  if (value === 0) {
    return (
      <div
        className="rounded-md flex items-center justify-center border-2 border-dashed"
        style={{
          ...tileStyle,
          borderColor: 'var(--tile-empty-border)',
          background: 'transparent',
        }}
      />
    );
  }

  return (
    <button
      className={`
        rounded-md flex items-center justify-center font-heading font-bold text-white
        transition-all duration-150 ease-out select-none
        ${isMovable ? 'cursor-pointer hover:scale-105 hover:brightness-110 active:scale-[0.97]' : 'cursor-not-allowed opacity-80'}
      `}
      style={{
        ...tileStyle,
        background: isMovable ? '#4a92fe' : 'var(--tile-bg)',
        boxShadow: isMovable ? '0 4px 12px rgba(0,0,0,0.35)' : 'var(--shadow)',
      }}
      onClick={handleClick}
    >
      {value}
    </button>
  );
}

interface PuzzleGridProps {
  board: Board;
  onTileClick: (row: number, col: number) => void;
  movableTiles: Position[];
  gridSize?: number;
  onMoveComplete?: () => void;
}

export function PuzzleGrid({
  board,
  onTileClick,
  movableTiles,
  gridSize = 360,
}: PuzzleGridProps) {
  const tileSize = Math.floor((gridSize - 32) / 4); // 8px padding, 4px gap
  const gap = 4;

  const movableSet = useMemo(() => {
    return new Set(movableTiles.map((p) => `${p.row},${p.col}`));
  }, [movableTiles]);

  return (
    <div
      className="rounded-lg p-2 grid grid-cols-4 gap-1"
      style={{
        width: gridSize,
        height: gridSize,
        background: 'var(--board-bg)',
        gap: gap,
      }}
    >
      {board.map((row, r) =>
        row.map((value, c) => (
          <Tile
            key={`${r}-${c}`}
            value={value}
            row={r}
            col={c}
            isMovable={movableSet.has(`${r},${c}`)}
            onClick={onTileClick}
            size={tileSize}
          />
        ))
      )}
    </div>
  );
}
