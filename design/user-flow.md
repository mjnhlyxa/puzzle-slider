# 15-Puzzle Sliding Game — User Flows

## Screen Map

```
[Lobby / Home]
  └── [New Game] ──────→ [Game — Playing]
  │
  └── [Leaderboard] ───→ [Leaderboard — View]
  │
  └── [Shared Link] ───→ [Game — Playing (with shared state)]
```

## [Lobby / Home]

**What user sees:**
- Header: "15 PUZZLE" title + "Leaderboard" nav button
- Center: miniature 4x4 grid preview (solved state, static)
- Large "NEW GAME" primary button
- Small "Shuffle" secondary button (reshuffles without resetting goal)
- Footer: "Best: X moves • Y games played" stats

**Actions available:**
| Action | Destination |
|--------|-------------|
| Click "NEW GAME" | → Game (fresh shuffle, timer starts on first move) |
| Click "Shuffle" | → Game (new shuffle, same as above but faster restart) |
| Click "Leaderboard" | → Leaderboard screen |
| Keyboard: Enter | → New Game |

---

## [Game — Playing]

**What user sees:**
- Header: back arrow + "PUZZLE" + share icon
- Stats bar: "23 moves • 01:27" timer
- Main: 4x4 grid with tiles 1-15 and one empty space
- Empty tile space is visually distinct (dashed border)
- Adjacent-to-empty tiles get a subtle hover highlight
- Footer: "Shuffle" + "Give Up" buttons

**Tile interaction flow:**
1. User hovers tile → if adjacent to empty, tile lifts slightly (scale 1.05)
2. User clicks tile → if adjacent to empty:
   - Tile slides into empty space (CSS transition 0.15s)
   - Move counter increments
   - Win check runs
   - Non-adjacent tiles: cursor not-allowed, no action
3. Keyboard: Arrow keys move the empty space marker, Enter slides tile

**Keyboard navigation:**
- Arrow keys: highlight which tile would move into empty
- Enter/Space: confirm the move

**Win flow:**
1. Tiles reach order 1-15 (empty bottom-right) → checkWin returns true
2. Timer stops
3. 500ms delay → WinModal appears with confetti burst
4. WinModal: shows moves + time, name input (optional), Submit Score, Copy Link, New Puzzle

**Give Up flow:**
1. User clicks "Give Up"
2. Confirmation modal: "Are you sure? This won't count as a win."
3. On confirm: game marked abandoned, returns to Lobby

**Actions available:**
| Action | Destination |
|--------|-------------|
| Click tile (adjacent) | → Tile slides, state updates, win check |
| Click "Shuffle" | → Board re-shuffles, timer resets, moves reset |
| Click "Share" | → Copy link modal with encoded URL |
| Click "Give Up" | → Confirmation modal → Lobby |
| Click back arrow | → Lobby (with unsaved state prompt if moves > 0) |

---

## [Leaderboard]

**What user sees:**
- Header: "LEADERBOARD" title + back arrow
- Top 3 scores displayed as podium: 1st (gold), 2nd (silver), 3rd (bronze)
- Scrollable list of remaining entries (4th-100th)
- Each entry: rank, name, moves, time, board seed (truncated)
- Empty state: "No scores yet! Complete a puzzle to be the first."
- "Play Now" CTA button at bottom

**Actions available:**
| Action | Destination |
|--------|-------------|
| Click "Play Now" | → Lobby → New Game |
| Click back arrow | → Lobby |
| Scroll | → Load more entries (paginated 20 at a time) |

---

## [Game — Shared Link State]

When user opens a shared link (`/game?state=abc123`):

**What user sees:**
- Same as [Game — Playing]
- Board is initialized from URL-decoded state
- "Shared Challenge!" banner at top: "Someone challenged you! Solve this puzzle."
- Timer starts immediately (not paused)
- Every action identical to normal game play
- On win: can submit to leaderboard normally

**Difference from normal:**
- No "Give Up" option (or it's disabled)
- Win does NOT auto-submit — must manually submit with name
- Share button is disabled (can't re-share same puzzle state)

---

## Global States

### Loading
- App-level: spinning puzzle icon centered
- Per-action: button shows spinner, disabled

### Error
- Network error: toast notification "Connection lost. Your game is saved."
- Invalid shared URL: "Invalid puzzle link. Starting new game." + auto-shuffle

### Empty (Leaderboard)
- Illustration: empty trophy icon
- Text: "No scores yet"
- CTA: "Play Now" button
