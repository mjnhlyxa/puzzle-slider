# 15-Puzzle Sliding Game — Brainstorm

> Status: Draft | Created: 2026-05-29

## Overview
A classic 15-puzzle sliding tile game where players rearrange a 4x4 grid of numbered tiles (1–15) by sliding them into the empty space to achieve ascending order. Clean, satisfying interactions with an optional leaderboard and move counter for score tracking.

## Game Concept
- **Genre**: Puzzle / Strategy
- **Platform**: Web browser — desktop primary, mobile responsive
- **Session length**: Quick 2–5 min per puzzle
- **Multiplayer**: Single-player only (async via leaderboard)
- **Account required**: No — anonymous play by default, optional name for leaderboard

## Target Audience
Casual puzzle enthusiasts who enjoy quick, satisfying spatial reasoning challenges. Appeals to both nostalgic players familiar with the classic puzzle and newcomers looking for a simple brain teaser.

## Core Gameplay Loop
1. Player sees a scrambled 4x4 grid with tiles 1–15 and one empty space.
2. Player clicks/taps an adjacent tile to slide it into the empty space.
3. Repeat until tiles are arranged in order (1–15, empty in bottom-right).
4. On win: display move count, time, and option to share or play again.
5. Optional: submit score to leaderboard.

## Features

### Must-Have (MVP)
- 4x4 sliding grid with tiles 1–15
- Tile click/tap to slide into adjacent empty space
- Shuffle button to generate a new solvable puzzle
- Move counter
- Timer (optional)
- Win detection — detect when tiles are in correct order
- Win celebration UI (confetti or overlay)
- Responsive mobile layout (portrait and landscape)

### Nice-to-Have (Post-MVP)
- Leaderboard (global + friends)
- Multiple difficulty levels (3x3, 4x4, 5x5)
- Themed tile sets (numbers, images, icons)
- Sound effects / haptic feedback
- Dark/light theme toggle

### Out of Scope
- Real-time multiplayer — single-player only
- Account system — anonymous by default
- Social login — leaderboard entry is name-entry only

## User Experience Goals
- **Time to first game**: Target < 15 seconds from landing to first move. No signup, no tutorial required.
- **Onboarding**: Rules are self-evident from the UI. Empty space is visually distinct. Adjacent movable tiles are subtly highlighted.
- **Mobile**: Grid scales to fit screen width. Touch targets are at least 44px. No pinch-zoom required.
- **Accessibility**: Keyboard navigable (arrow keys to move the empty space). Sufficient color contrast (WCAG AA).

## Social & Virality Features
- Share puzzle state via URL (encode board state in query param)
- "New Challenge" generates a shareable link
- Copy-to-clipboard share button

## Data to Persist
- **Game state** (mid-game persistence) — store current board state in MongoDB linked to a session ID
- **Move history** — record each move (tile direction) for replay or analytics
- **Match history** — past completed games with move count and time
- **Player identity** — anonymous UUID stored in localStorage
- **Leaderboard** — top scores stored in MongoDB (name, moves, time, board seed)

## Technical Feasibility Assessment

### Straightforward
- Frontend: Next.js with CSS Grid for the board, React state for tile positions
- Shuffling algorithm: Fisher-Yates with solvability check (must ensure puzzle is solvable)
- Win detection: simple array comparison
- Timer: useEffect with setInterval, cleanup on unmount

### Complex or Risky
- Solvability check on shuffle: 15-puzzle configurations have parity — half are unsolvable. Must validate.
- Responsive scaling: tiles must maintain square aspect ratio across screen sizes
- Share state via URL: board state encoding/decoding for shareable links

### Open Questions
- Should leaderboard store best time, best moves, or both?
- What encoding scheme for board state in shareable URL? Base64 encode a 16-character string?
- MongoDB connection: use FastAPI backend to store/retrieve leaderboard data, or direct from Next.js API routes?

## Competitive Landscape
Existing 15-puzzle games online are mostly basic and unstyled. Differentiation through:
- Polished micro-interactions (smooth tile slides, win celebration)
- Shareable challenge links
- Optional global leaderboard
- Responsive design that works beautifully on mobile
