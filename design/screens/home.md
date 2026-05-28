# Lobby / Home Screen

**Route**: `/`
**Purpose**: Landing page where players start a new game or view the leaderboard

## Layout (Desktop, 1024px+)

```
+--------------------------------------------------+
| [Logo/Title]              [Leaderboard →]        |  Header: 64px
+--------------------------------------------------+
|                                                  |
|            +------------------+                  |
|            |  1  2  3  4      |                  |  Mini preview grid
|            |  5  6  7  8      |   [NEW GAME]     |  (static, solved)
|            |  9 10 11 12      |                  |
|            | 13 14 15  _     |   [Shuffle]      |
|            +------------------+                  |
|                                                  |
|         Best: --  •  Games: 0                    |  Stats footer
+--------------------------------------------------+
```

## Layout (Mobile, 375px)

```
+--------------------------------+
| [15 PUZZLE]    [Leaderboard→]  |  Header: 56px
+--------------------------------+
|                                |
|      +----------------+        |
|      |  1  2  3  4    |        |  Grid: 280px
|      |  5  6  7  8    |        |
|      |  9 10 11 12    |        |
|      | 13 14 15  _    |        |
|      +----------------+        |
|                                |
|      [    NEW GAME    ]        |  Buttons: full width
|        [  Shuffle  ]           |
|                                |
|     Best: --  •  Games: 0       |
+--------------------------------+
```

## Elements

| Element | Description | Behavior |
|---------|-------------|----------|
| Logo/Title | "15 PUZZLE" in Outfit font | Static, no interaction |
| Leaderboard button | Ghost/outline button with Trophy icon | Click → /leaderboard |
| Mini grid | Static 4x4 grid, solved state | Decorative only |
| NEW GAME button | Primary blue, large, full width on mobile | Click → /game, starts fresh shuffle |
| Shuffle button | Secondary gray, smaller than primary | Click → /game, quicker restart |
| Stats footer | "Best: X moves • Games: Y" | Updates from localStorage |

## States

### Default
- Loads instantly (SSG page)
- Stats initialized from localStorage

### Loading
- N/A (page is static)

### Empty
- "Games: 0" shows zero
- "Best: --" shows em-dash when no completed games

## Key Interactions

### NEW GAME click:
1. Navigate to `/game`
2. Generate new solvable puzzle via `shufflePuzzle(seed)`
3. Timer starts at 0 (not running until first tile click)
4. Move counter at 0

### Shuffle click:
- Same flow as NEW GAME but faster (no page transition delay expectation)
- Uses different seed for variety
