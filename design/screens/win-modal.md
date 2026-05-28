# Win Modal

**Route**: `/game` (overlay when puzzle solved)
**Purpose**: Celebrate win, capture name for leaderboard, enable replay and sharing

## Layout

```
+------------------------------------------+
|                                          |
|           (Confetti burst)                |
|                                          |
|         🎉 Puzzle Solved! 🎉             |  Heading: 28px, success green
|                                          |
|         23 moves • 01:27                 |  Stats: 18px, centered
|                                          |
|  ┌────────────────────────────────────┐  |
|  │ Your name (optional)               │  |
|  │ [________________________]        │  |  Input: 48px height
|  └────────────────────────────────────┘  |
|                                          |
|  [    Submit Score    ]                   |  Primary button: full width
|  [    Copy Challenge Link    ]            |  Secondary button
|  [    New Puzzle    ]                     |  Ghost/text button
|                                          |
+------------------------------------------+
```

## Elements

| Element | Description | Behavior |
|---------|-------------|----------|
| Confetti | CSS/canvas animation | Burst on modal open, 2-3 seconds |
| Heading | "Puzzle Solved!" | Success green color, emojis flanking |
| Stats | "X moves • MM:SS" | From game state at win moment |
| Name input | Optional text input | Placeholder: "Anonymous", max 30 chars |
| Submit Score | Primary blue button | POST to leaderboard → close modal → show rank toast |
| Copy Link | Secondary gray button | Copy current `?state=` URL → toast "Link copied!" |
| New Puzzle | Ghost text button | Close modal → shuffle → continue playing |
| Close X | Top-right corner | Dismiss modal (must still click New Puzzle or use board) |

## States

### Default (win just detected)
- Modal appears with 500ms delay after last move
- Confetti plays automatically
- Focus trap inside modal
- Escape key doesn't close (must choose an action)

### Submitting
- Button shows spinner
- Input disabled
- Other buttons disabled

### Submitted successfully
- Modal closes
- Toast: "Score submitted! Ranked #X"
- Player can continue playing (new puzzle on next shuffle)

### Link copied
- Toast: "Challenge link copied to clipboard!"
- No close of modal

## Key Interactions

### Submit Score click:
1. Validate name (max 30 chars)
2. POST /api/leaderboard { playerName, moves, time, boardSeed }
3. On success: close modal, show rank toast
4. On error: show error inline below button

### Copy Challenge Link click:
1. Encode current board state → URL param
2. Copy to clipboard
3. Show toast "Link copied!"
4. Modal stays open

### New Puzzle click:
1. Close modal
2. Call shuffle() → new board
3. Reset moves and timer
4. Continue playing

### X / backdrop click:
- Modal closes
- Board state preserved (can keep playing or shuffle)
- No action taken (score not submitted, no link copied)
