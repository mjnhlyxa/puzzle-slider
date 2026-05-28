# Game Screen

**Route**: `/game` or `/game?state=<encoded>`
**Purpose**: Core gameplay — the 4x4 sliding puzzle grid with move tracking and timer

## Layout (Desktop, 1024px+)

```
+--------------------------------------------------+
| [←]          PUZZLE          [Share ↗]           |  Header: 56px
+--------------------------------------------------+
|                                                  |
|   Moves: 23            Time: 01:27             |  Stats bar: 48px
|                                                  |
|          +------------------------+              |
|          |  1  2  3  4               |           |
|          |  5  6  7  8               |           |  Grid: 360px
|          |  9 10 11 __               |  ← empty   |
|          | 12 13 14 15               |           |
|          +------------------------+              |
|                                                  |
|   [  Shuffle  ]       [  Give Up  ]              |  Footer: 64px
+--------------------------------------------------+
```

## Layout (Mobile, 375px)

```
+--------------------------------+
| [←]    PUZZLE    [Share ↗]    |  Header: 48px
+--------------------------------+
|  Moves: 23  •  Time: 01:27    |  Stats bar: 40px
|                                |
|      +----------------+        |
|      |  1  2  3  4    |        |  Grid: 280px
|      |  5  6  7  8    |        |
|      |  9 10 11 __    |        |
|      | 12 13 14 15    |        |
|      +----------------+        |
|                                |
|   [Shuffle]      [Give Up]     |  Footer: 56px
+--------------------------------+
```

## Elements

| Element | Description | Behavior |
|---------|-------------|----------|
| Back arrow | Left chevron, top-left | Click → Lobby (with unsaved prompt if moves > 0) |
| Title | "PUZZLE" centered | Static |
| Share button | Share icon, top-right | Click → copy share URL to clipboard, show toast "Link copied!" |
| Move counter | "Moves: X" with Move icon | Increments on each valid tile click |
| Timer | "MM:SS" format with Clock icon | Starts on first tile click, stops on win/Give Up |
| Tile (1-15) | Numbered blue square | Click → if adjacent to empty, slides into empty space |
| Empty tile | Dashed border, no number | Visual placeholder only |
| Shuffle button | Secondary style | Click → re-shuffles board, resets moves/time |
| Give Up button | Danger style (red outline) | Click → confirmation modal |

## Tile States

| State | Visual |
|-------|--------|
| Default | Blue tile (#3b82f6), white number, subtle shadow |
| Hoverable (adjacent to empty) | Slight lift (scale 1.03), brighter blue (#60A5FA), stronger shadow |
| Not movable | Default cursor, no hover effect, slightly dimmed |
| Active/pressed | Scale down (0.97), darker blue |
| Sliding | CSS transform slide animation 0.15s |

## Shared / Challenge Banner

When loaded with `?state=` param, show a banner:
```
+--------------------------------+
| 🎯 Shared Challenge! Solve it! |  Banner: warning amber
+--------------------------------+
```
Banner appears above the stats bar. Disappears on first move.

## States

### Default (new game)
- Board shuffled with solvable configuration
- Timer at 00:00, not running
- Move counter at 0
- Focus on first movable tile

### Playing
- Timer running
- Moves incrementing
- Any tile click processes the move

### Win State
- Timer stops
- 500ms delay
- WinModal overlays with confetti
- Board remains visible (dimmed behind modal)

### Shared Challenge
- Board loaded from URL param
- "Shared Challenge!" banner shown
- Share button disabled/hidden
- All gameplay normal

### Loading (shared URL initial decode)
- Brief spinner centered on grid area
- "Loading challenge..." text

### Error (invalid URL state)
- Toast: "Invalid puzzle link. Starting new game."
- Board shuffles normally

## Key Interactions

### Tile click:
1. Check: is tile at (row, col) adjacent to empty space?
2. If YES: swap tile with empty, increment moves, check win
3. If NO: ignore click (no visual feedback for invalid clicks)

### Timer start:
- Timer begins on first tile click (not on page load)
- Gets stored with game state on each move

### Win detection:
After each move:
```typescript
if (checkWin(board)) {
  stopTimer();
  setTimeout(() => openWinModal(), 500);
}
```

### Give Up confirmation:
1. Click "Give Up"
2. Modal: "Give Up?" + "Your progress will be lost." + [Cancel] [Confirm]
3. Confirm → mark game as abandoned in localStorage → return to Lobby
