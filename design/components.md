# 15-Puzzle Sliding Game — Reusable Components

## Button
**Purpose**: Primary interaction element for all CTAs  
**Used on**: Home (New Game, Shuffle), Game (Shuffle, Give Up), Leaderboard (Play Now), WinModal (Submit, Copy Link)  
**Variants**:
- `variant`: `"primary"` | `"secondary"` | `"ghost"` | `"danger"`
  - primary: blue bg (#3b82f6), white text
  - secondary: gray bg (#374151), white text
  - ghost: transparent, subtle border
  - danger: red outline (#ef4444), red text
- `size`: `"sm"` (32px) | `"md"` (40px) | `"lg"` (48px)
- `disabled`: boolean — reduced opacity, no pointer events
- `loading`: boolean — spinner replaces text

**States**:
- Default: base styles per variant
- Hover: primary-hover / secondary-hover brightness
- Active/pressed: scale 0.97
- Disabled: opacity 0.5, cursor not-allowed
- Loading: spinner centered, text hidden

---

## Input / TextInput
**Purpose**: Name entry field in WinModal  
**Props**:
- `placeholder`: string
- `maxLength`: number (30 for name field)
- `value`: string
- `onChange`: (e: ChangeEvent) => void
- `disabled`: boolean

**States**:
- Default: dark bg (#242838), border (#374151)
- Focus: border becomes primary blue, subtle glow
- Error: border red (#ef4444), error message below
- Disabled: opacity 0.5

---

## Modal / Dialog
**Purpose**: Overlay container for WinModal, Give Up confirmation  
**Props**:
- `isOpen`: boolean
- `onClose`: () => void
- `title?:` string
- `children`: React node
- `size`: `"sm"` | `"md"` | `"lg"` (default md)

**States**:
- Closed: display none
- Open: centered, backdrop blur/darken
- Enter animation: scale 0.9→1, opacity 0→1, 0.2s ease
- Exit: reverse of enter

**Accessibility**: Focus trap, Escape closes, backdrop click closes

---

## Card
**Purpose**: Container for stat displays, leaderboard entries  
**Props**:
- `children`: React node
- `padding`: `"sm"` | `"md"` | `"lg"`
- `hoverable`: boolean — adds hover lift effect

**States**:
- Default: surface bg (#1a1d27), border, shadow-sm
- Hoverable: hover → shadow-md, slight translateY(-2px)

---

## Badge
**Purpose**: Rank badges on leaderboard, move counter icon badge  
**Variants**:
- `"gold"` (#fbbf24 bg)
- `"silver"` (#9ca3af bg)
- `"bronze"` (#d97706 bg)
- `"success"` (green)
- `"warning"` (amber)
- `"error"` (red)

**States**: Static display only

---

## Avatar
**Purpose**: Player representation (for future multiplayer)  
**Props**:
- `name`: string (shows first letter as fallback)
- `size`: `"sm"` | `"md"` | `"lg"`

**States**:
- With image: circular image
- Without: colored circle with initial letter

---

## Tile
**Purpose**: Individual numbered game piece on the puzzle grid  
**Props**:
- `value`: number (1-15)
- `position`: `{ row: number; col: number }`
- `isMovable`: boolean (highlight if adjacent to empty)
- `onClick`: () => void

**States**:
- Default: blue bg, white number, subtle shadow
- Hoverable: scale 1.03, brighter
- Active/pressed: scale 0.97
- Not movable: no hover effect, dimmed

---

## TileEmpty
**Purpose**: Visual representation of the empty space in the grid  
**Visual**: Dashed border, transparent fill, matches tile dimensions

---

## PuzzleGrid
**Purpose**: 4x4 CSS Grid container holding all tiles  
**Props**:
- `board`: number[][] (4x4, 0 = empty)
- `onTileClick`: (row: number, col: number) => void
- `movableTiles`: Position[] (precomputed for performance)

**States**:
- Normal: all tiles rendered
- Loading: skeleton tiles with shimmer

---

## Stats
**Purpose**: Displays move count and elapsed time  
**Props**:
- `moves`: number
- `time`: number (seconds, displayed as MM:SS)

**States**: Static display, updates reactively

---

## ConfettiCelebration
**Purpose**: Win celebration visual effect  
**Props**: None (plays on mount)  
**Implementation**: CSS keyframe animation or canvas-based  
**States**: Plays on mount, auto-cleans after 3 seconds

---

## Toast
**Purpose**: Brief feedback messages (link copied, score submitted, errors)  
**Props**:
- `message`: string
- `type`: `"success"` | `"error"` | `"info"`
- `duration`: number (ms, default 3000)

**States**:
- Enter: slide up from bottom, fade in
- Visible: 3 seconds
- Exit: fade out, slide down
