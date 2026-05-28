# Acceptance Criteria — 15-Puzzle Sliding Game

> **Status**: Draft | Created: 2026-05-29 | Based on: plan/ + design/
> **Format**: Given-When-Then (BDD)
> **Total ACs**: 38

---

## Table of Contents
1. [Anonymous Identity](#1-anonymous-identity)
2. [Game Setup & Shuffling](#2-game-setup--shuffling)
3. [Core Gameplay](#3-core-gameplay)
4. [Move & Timer Tracking](#4-move--timer-tracking)
5. [Win Detection & Celebration](#5-win-detection--celebration)
6. [Leaderboard](#6-leaderboard)
7. [Sharing & URL State](#7-sharing--url-state)
8. [Give Up / Abandonment](#8-give-up--abandonment)
9. [Mobile Experience](#9-mobile-experience)
10. [Error Handling](#10-error-handling)
11. [Data Persistence](#11-data-persistence)

---

## 1. Anonymous Identity

### AC-ID-001: Anonymous player ID is generated on first visit
**Given**: Player opens the game for the first time (no localStorage data)
**When**: The game page loads
**Then**: A unique UUID (v4) is generated and stored in localStorage as `playerId`

### AC-ID-002: Player ID persists across page reloads
**Given**: Player has a `playerId` in localStorage
**When**: Player reloads the page or opens a new browser tab to the same origin
**Then**: The same `playerId` is retrieved from localStorage and used

### AC-ID-003: Default player name is "Anonymous"
**Given**: Player has no name set in localStorage or in a submitted score
**When**: Player views the leaderboard or submits a score
**Then**: The player name displays as "Anonymous"

---

## 2. Game Setup & Shuffling

### AC-SETUP-001: New game displays a solvable 4x4 puzzle
**Given**: Player clicks "NEW GAME" on the lobby
**When**: The game page loads
**Then**: A 4x4 grid is displayed with tiles numbered 1-15 and one empty space, in a scrambled but solvable configuration

### AC-SETUP-002: Shuffle generates a solvable configuration
**Given**: Player clicks "Shuffle" during a game
**When**: The shuffle action is triggered
**Then**: All 16 positions contain exactly the numbers 1-15 and 0 (empty), with no duplicates or missing numbers

### AC-SETUP-003: All shuffled configurations are solvable
**Given**: The shuffle function is called
**When**: A new puzzle is generated (up to 1000 consecutive shuffles)
**Then**: Every generated puzzle passes the parity check (is solvable)

### AC-SETUP-004: Solved state is visually distinct
**Given**: Player is on the lobby page
**When**: Player views the mini grid preview
**Then**: The grid shows tiles 1-15 in order (rows 1-4) with the empty space at the bottom-right position

### AC-SETUP-005: Timer does not start until first tile click
**Given**: Player loads the game page (new or shuffled)
**When**: The page loads
**Then**: The timer displays "00:00" and is not running

---

## 3. Core Gameplay

### AC-GAME-001: Clicking an adjacent tile slides it into the empty space
**Given**: The board has tile X at position (row, col) and empty at (emptyRow, emptyCol)
**When**: Player clicks tile X and (row, col) is directly adjacent to (emptyRow, emptyCol) (horizontally or vertically)
**Then**: Tile X moves to (emptyRow, emptyCol), the empty space moves to (row, col), with a smooth slide animation

### AC-GAME-002: Clicking non-adjacent tile does nothing
**Given**: Tile X is at (row, col) and the empty space is at (emptyRow, emptyCol)
**When**: Player clicks tile X and (row, col) is NOT adjacent to (emptyRow, emptyCol)
**Then**: No tile moves, the board state is unchanged, no error shown

### AC-GAME-003: Movable tiles are visually highlighted on hover
**Given**: Player hovers over a tile during gameplay
**When**: The tile is adjacent to the empty space
**Then**: The tile shows a hover effect (scale 1.03-1.05, brighter color, stronger shadow) indicating it can slide

### AC-GAME-004: Non-adjacent tiles do not show hover effect
**Given**: Player hovers over a tile
**When**: The tile is NOT adjacent to the empty space
**Then**: The tile cursor shows "not-allowed" and no visual hover effect

### AC-GAME-005: Keyboard navigation with arrow keys
**Given**: Player presses an arrow key on the game page
**When**: Arrow key is pressed
**Then**: All tiles adjacent to the empty space are highlighted as "movable" (visual confirmation of which move would occur)

### AC-GAME-006: Keyboard Enter confirms move for highlighted tile
**Given**: Player has highlighted movable tiles via arrow keys
**When**: Player presses Enter or Space
**Then**: The first highlighted tile slides into the empty space

---

## 4. Move & Timer Tracking

### AC-STATS-001: Move counter increments on valid tile click
**Given**: The move counter shows "N moves"
**When**: Player clicks a valid movable tile that slides into the empty space
**Then**: The move counter updates to "N+1 moves"

### AC-STATS-002: Timer starts on first valid tile click
**Given**: Timer is at "00:00" and not running
**When**: Player clicks the first valid movable tile
**Then**: Timer begins counting up from "00:00", updating every second

### AC-STATS-003: Timer formats as MM:SS
**Given**: The elapsed time is T seconds
**When**: The timer displays
**Then**: It shows "MM:SS" where MM is T // 60 and SS is T % 60, zero-padded to 2 digits

### AC-STATS-004: Timer stops when puzzle is solved or player gives up
**Given**: Timer is running (game in progress or shared challenge)
**When**: Player either solves the puzzle OR clicks "Give Up"
**Then**: Timer stops at the current elapsed time

### AC-STATS-005: Shuffle resets both move counter and timer
**Given**: Player has made N moves and timer shows MM:SS
**When**: Player clicks "Shuffle"
**Then**: Moves reset to 0, timer resets to 00:00 and stops

---

## 5. Win Detection & Celebration

### AC-WIN-001: Win detected when tiles are in solved order
**Given**: The board state after a move
**When**: Tiles are arranged as [[1,2,3,4],[5,6,7,8],[9,10,11,12],[13,14,15,0]]
**Then**: The system marks the game as won, triggers win celebration

### AC-WIN-002: Win modal appears 500ms after solving last tile
**Given**: Player makes the winning move
**When**: 500ms elapse after the win condition is detected
**Then**: The WinModal appears with confetti animation

### AC-WIN-003: Win modal displays move count and time
**Given**: Player just won with M moves and T seconds elapsed
**When**: WinModal appears
**Then**: It displays "{M} moves • {formatted_time}" where formatted_time is MM:SS

### AC-WIN-004: Name input in win modal is optional
**Given**: WinModal is open
**When**: Player leaves the name input blank or empties it
**Then**: The submitted score uses "Anonymous" as the player name

### AC-WIN-005: "Submit Score" sends correct data to leaderboard API
**Given**: Player won with M moves, T seconds, boardSeed S, and name N
**When**: Player clicks "Submit Score"
**Then**: A POST request is sent to /api/leaderboard with body { player_name: N, moves: M, time: T, board_seed: S }

### AC-WIN-006: New Puzzle closes modal and shuffles board
**Given**: WinModal is open
**When**: Player clicks "New Puzzle"
**Then**: WinModal closes, board shuffles to a new solvable state, moves reset to 0, timer resets to 00:00

---

## 6. Leaderboard

### AC-LEADER-001: Leaderboard shows top 100 scores
**Given**: There are 100+ scores in the database
**When**: Player navigates to the leaderboard page
**Then**: Up to 100 entries are displayed, sorted by moves (ascending), then time (ascending)

### AC-LEADER-002: Leaderboard entries show rank, name, moves, time
**Given**: Player is on the leaderboard page
**When**: The leaderboard loads successfully
**Then**: Each row displays: rank number, player name (or "Anonymous"), total moves, total time (MM:SS format)

### AC-LEADER-003: Leaderboard shows loading skeleton while fetching
**Given**: Player navigates to the leaderboard page
**When**: The API request is in flight
**Then**: A loading skeleton (podium cards + list rows with shimmer animation) is displayed

### AC-LEADER-004: Empty leaderboard shows appropriate empty state
**Given**: The leaderboard collection is empty (no scores submitted yet)
**When**: Player loads the leaderboard page
**Then**: An empty state is shown with: a trophy icon, text "No scores yet!", and a "Play Now" CTA button

### AC-LEADER-005: Leaderboard errors show retry option
**Given**: The leaderboard API call fails
**When**: Player is on the leaderboard page
**Then**: An error message "Couldn't load leaderboard. Try again." is displayed with a retry button

---

## 7. Sharing & URL State

### AC-SHARE-001: Share button copies encoded board state to clipboard
**Given**: Player is on the game page with a valid board state
**When**: Player clicks "Share"
**Then**: The URL with "?state=<encoded>" parameter is copied to clipboard, and a toast "Link copied!" appears

### AC-SHARE-002: Opening shared URL loads the same board state
**Given**: A player has a shareable link with encoded board state
**When**: Another player (or the same player) opens that URL
**Then**: The game page loads with exactly the same board configuration shown

### AC-SHARE-003: Shared challenge banner appears on load
**Given**: Player opens a URL with "?state=<encoded>"
**When**: The board state is decoded and loaded
**Then**: A "Shared Challenge! Solve this puzzle." banner is displayed above the grid

### AC-SHARE-004: Invalid shared URL falls back to new shuffled puzzle
**Given**: Player opens a malformed shared link (invalid base64 or invalid board structure)
**When**: The URL state cannot be decoded
**Then**: A toast "Invalid puzzle link. Starting new game." appears, and a new solvable puzzle is generated

### AC-SHARE-005: Share button is hidden/disabled for shared challenge games
**Given**: Player opened a shared challenge link
**When**: Player views the game page
**Then**: The Share button is disabled or hidden (to prevent re-sharing the same puzzle state without player's knowledge)

---

## 8. Give Up / Abandonment

### AC-GIVEUP-001: Give Up shows confirmation modal
**Given**: Player clicks "Give Up" during a game
**When**: Player has made at least 1 move
**Then**: A confirmation modal appears with text "Are you sure? Your progress will not be saved."

### AC-GIVEUP-002: Confirmation of Give Up returns to lobby
**Given**: Give Up confirmation modal is open
**When**: Player confirms "Give Up"
**Then**: The game is marked as abandoned, player is redirected to the lobby page

### AC-GIVEUP-003: Cancellation of Give Up returns to game
**Given**: Give Up confirmation modal is open
**When**: Player clicks "Cancel"
**Then**: The modal closes and the game continues exactly as before

### AC-GIVEUP-004: Give Up is not available on shared challenge (or limited)
**Given**: Player opened a shared challenge link
**When**: Player views the game page
**Then**: The "Give Up" button is hidden or disabled, preventing abandonment of the shared puzzle

---

## 9. Mobile Experience

### AC-MOBILE-001: Game is playable at 375px viewport width
**Given**: Player opens the game on a mobile device at 375px width
**When**: Player plays through the full game flow (new game, moves, shuffle, leaderboard)
**Then**: No horizontal scrolling is required; all elements fit within the viewport width

### AC-MOBILE-002: Touch targets are at least 44x44px
**Given**: Player is on a mobile device
**When**: Player measures any interactive element (tile, button)
**Then**: All tiles and buttons meet or exceed 44x44px touch target size

### AC-MOBILE-003: Grid scales to fit mobile screens
**Given**: Player is on a mobile device at 375px
**When**: Player views the game board
**Then**: Grid max-width is 280px, tiles are 60px, gaps are 3px, and the grid is fully visible

### AC-MOBILE-004: Tile slide animation is smooth on mobile
**Given**: Player taps a valid movable tile on a mobile device
**When**: The tile slides into the empty space
**Then**: The animation completes within 0.15-0.2 seconds, with no jank or lag

### AC-MOBILE-005: All functionality accessible via touch
**Given**: Player is on a mobile device
**When**: Player attempts to use every feature (new game, shuffle, share, give up, leaderboard, win modal actions)
**Then**: All features are accessible via touch interactions with no hover-only interactions

---

## 10. Error Handling

### AC-ERROR-001: Network error shows toast notification
**Given**: Player loses internet connection during gameplay
**When**: An API call fails due to network unavailability
**Then**: A toast notification "Connection lost. Your game is saved." appears; game state is preserved locally

### AC-ERROR-002: Loading state shown during leaderboard fetch
**Given**: Player is on the leaderboard page and the data is being fetched
**When**: The fetch request is in flight
**Then**: A skeleton loading state is shown

### AC-ERROR-003: Submit score error shows inline error message
**Given**: Player clicks "Submit Score" but the API returns an error
**When**: The POST /api/leaderboard fails
**Then**: An error message appears inline below the submit button "Failed to submit score. Please try again."

### AC-ERROR-004: Invalid shared URL decoded gracefully with toast
**Given**: Player opens a URL with a malformed `?state=` parameter
**When**: The decode function catches the error
**Then**: The game starts a new valid puzzle and shows toast "Invalid puzzle link. Starting new game."

---

## 11. Data Persistence

### AC-PERSIST-001: Game state survives page refresh
**Given**: Player is in the middle of a game with board state, move count, and time
**When**: Player refreshes the page (without clearing localStorage)
**Then**: The board is restored to the same configuration, move count and time are restored

### AC-PERSIST-002: Completed game can be recorded with score submission
**Given**: Player wins a game
**When**: Player enters their name and clicks "Submit Score"
**Then**: A record is created in the MongoDB leaderboard collection with player_name, moves, time, board_seed, created_at

### AC-PERSIST-003: Stats (best moves, games played) persist to localStorage
**Given**: Player completes a game with a new personal best (fewest moves) or first game ever
**When**: The game ends and the page is about to unload
**Then**: The "best" move count and total "games played" count are saved to localStorage

### AC-PERSIST-004: Stats display reflects persisted data on next load
**Given**: Player has completed N games with a personal best of B moves
**When**: Player returns to the lobby page
**Then**: Stats footer shows "Best: B moves • Games: N"

---

## AC Summary

| AC ID | Feature | Priority | Tested |
|-------|---------|----------|--------|
| AC-ID-001 | Anonymous ID generation | Must Have | ❌ |
| AC-ID-002 | Player ID persists | Must Have | ❌ |
| AC-ID-003 | Default name "Anonymous" | Must Have | ❌ |
| AC-SETUP-001 | New game displays solvable puzzle | Must Have | ❌ |
| AC-SETUP-002 | Shuffle generates solvable config | Must Have | ❌ |
| AC-SETUP-003 | All shuffled configs solvable | Must Have | ❌ |
| AC-SETUP-004 | Solved state visually distinct | Must Have | ❌ |
| AC-SETUP-005 | Timer does not start until first click | Must Have | ❌ |
| AC-GAME-001 | Adjacent tile slides into empty | Must Have | ❌ |
| AC-GAME-002 | Non-adjacent tile click does nothing | Must Have | ❌ |
| AC-GAME-003 | Movable tiles highlighted on hover | Must Have | ❌ |
| AC-GAME-004 | Non-movable tiles show no hover | Must Have | ❌ |
| AC-GAME-005 | Arrow keys highlight movable tiles | Should Have | ❌ |
| AC-GAME-006 | Enter confirms move | Should Have | ❌ |
| AC-STATS-001 | Move counter increments on valid move | Must Have | ❌ |
| AC-STATS-002 | Timer starts on first valid click | Must Have | ❌ |
| AC-STATS-003 | Timer formats as MM:SS | Must Have | ❌ |
| AC-STATS-004 | Timer stops on win or give up | Must Have | ❌ |
| AC-STATS-005 | Shuffle resets timer and moves | Must Have | ❌ |
| AC-WIN-001 | Win detected in solved order | Must Have | ❌ |
| AC-WIN-002 | Win modal appears 500ms after win | Must Have | ❌ |
| AC-WIN-003 | Win modal shows moves and time | Must Have | ❌ |
| AC-WIN-004 | Name input is optional | Must Have | ❌ |
| AC-WIN-005 | Submit Score sends correct POST | Must Have | ❌ |
| AC-WIN-006 | New Puzzle closes modal and shuffles | Must Have | ❌ |
| AC-LEADER-001 | Leaderboard shows top 100 | Must Have | ❌ |
| AC-LEADER-002 | Entry shows rank, name, moves, time | Must Have | ❌ |
| AC-LEADER-003 | Loading skeleton while fetching | Must Have | ❌ |
| AC-LEADER-004 | Empty state when no scores | Must Have | ❌ |
| AC-LEADER-005 | Error shows retry option | Must Have | ❌ |
| AC-SHARE-001 | Share copies encoded URL | Must Have | ❌ |
| AC-SHARE-002 | Shared URL loads same board | Must Have | ❌ |
| AC-SHARE-003 | Shared challenge banner shown | Must Have | ❌ |
| AC-SHARE-004 | Invalid shared URL falls back | Must Have | ❌ |
| AC-SHARE-005 | Share disabled on shared challenge | Should Have | ❌ |
| AC-GIVEUP-001 | Give Up confirmation modal | Must Have | ❌ |
| AC-GIVEUP-002 | Confirm Give Up returns to lobby | Must Have | ❌ |
| AC-GIVEUP-003 | Cancel Give Up continues game | Must Have | ❌ |
| AC-GIVEUP-004 | Give Up disabled on shared challenge | Should Have | ❌ |
| AC-MOBILE-001 | Playable at 375px | Must Have | ❌ |
| AC-MOBILE-002 | Touch targets min 44x44px | Must Have | ❌ |
| AC-MOBILE-003 | Grid scales for mobile | Must Have | ❌ |
| AC-MOBILE-004 | Smooth animation on mobile | Must Have | ❌ |
| AC-MOBILE-005 | All features via touch | Must Have | ❌ |
| AC-ERROR-001 | Network error toast | Must Have | ❌ |
| AC-ERROR-002 | Loading state during fetch | Must Have | ❌ |
| AC-ERROR-003 | Submit score error inline | Must Have | ❌ |
| AC-ERROR-004 | Invalid URL decoded gracefully | Must Have | ❌ |
| AC-PERSIST-001 | Game state survives refresh | Nice to Have | ❌ |
| AC-PERSIST-002 | Completed game recorded | Nice to Have | ❌ |
| AC-PERSIST-003 | Stats persist to localStorage | Nice to Have | ❌ |
| AC-PERSIST-004 | Stats display on next load | Nice to Have | ❌ |

## Notes

- **Parity check**: The 15-puzzle has a parity constraint — exactly half of all possible board configurations are solvable. Implementation must use the inversion count + Manhattan distance parity check during shuffle.
- **URL encoding**: Board state is encoded as a flattened 16-character string where 0 is replaced with ".", then base64 encoded for URL safety.
- **Single-player**: No real-time sync needed. Game is always single-player; shared challenge still runs in single-player mode.
- **Leaderboard ranking**: Sorted by moves ascending first, then time ascending as tiebreaker.
