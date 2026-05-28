# Leaderboard Screen

**Route**: `/leaderboard`
**Purpose**: Display top scores globally, motivate players to improve and return

## Layout (Desktop, 1024px+)

```
+--------------------------------------------------+
| [←]          LEADERBOARD           [Play →]     |  Header: 56px
+--------------------------------------------------+
|                                                  |
|  ┌─────────┐  ┌─────────┐  ┌─────────┐          |
|  │   🏆    │  │   🥈    │  │   🥉    │          |  Podium: top 3
|  │  Name   │  │  Name   │  │  Name   │          |
|  │ 42 moves│  │ 47 moves│  │ 51 moves│          |
|  │ 1:23   │  │ 1:45   │  │ 2:01   │          |
|  └─────────┘  └─────────┘  └─────────┘          |
|                                                  |
|  +--------------------------------------------+ |
|  | 4.  Anonymous  |  53 moves |  2:12          | |
|  | 5.  Minh       |  55 moves |  2:30          | |  Scrollable list
|  | 6.  Player123  |  58 moves |  3:01          | |
|  | ...                                          | |
|  +--------------------------------------------+ |
|                                                  |
+--------------------------------------------------+
```

## Layout (Mobile, 375px)

```
+--------------------------------+
| [←]   LEADERBOARD   [Play →]  |  Header: 48px
+--------------------------------+
|                                |
|  ┌───────┐ ┌───────┐ ┌───────┐ |
|  │  🏆   │ │  🥈   │ │  🥉   │ |  Podium: horizontal scroll
|  │ Name  │ │ Name  │ │ Name  │ |  or 3-column grid
|  │ 42 /  │ │ 47 /  │ │ 51 /  │ |
|  │ 1:23  │ │ 1:45  │ │ 2:01  │ |
|  └───────┘ └───────┘ └───────┘ |
|                                |
|  +----------------------------+ |
|  | 4.  Anonymous |  53 | 2:12 | |  List: compact
|  | 5.  Minh      |  55 | 2:30 | |
|  | 6.  Player   |  58 | 3:01 | |
|  +----------------------------+ |
+--------------------------------+
```

## Elements

| Element | Description | Behavior |
|---------|-------------|----------|
| Back arrow | Left chevron | Click → Lobby |
| Title | "LEADERBOARD" | Static |
| Play button | Primary CTA | Click → Lobby / New Game |
| Podium cards | Top 3 players | Visual ranking display |
| Rank badge | Medal icon + number | 1st gold, 2nd silver, 3rd bronze |
| List item | Rank, name, moves, time | Scrollable, odd/even row shading |
| Empty state | Trophy icon + text | Shown when no scores in DB |

## States

### Default (has scores)
- Podium shows top 3
- List shows 4th-100th
- Shows rank, name, moves, time per entry

### Loading
- Skeleton cards for podium
- Skeleton rows for list
- Shimmer animation

### Empty (no scores)
- Trophy icon centered (large, muted)
- Text: "No scores yet!"
- Subtext: "Complete your first puzzle to appear here."
- CTA button: "Play Now"

### Error
- Toast: "Couldn't load leaderboard. Try again."
- Retry button

## Key Interactions

### List scroll:
- Infinite scroll or "Load More" button
- Fetches next 20 entries when near bottom

### Submit from WinModal (on game page):
1. Player wins → WinModal
2. Enters name → clicks Submit Score
3. GET /leaderboard refetches → shows new entry
4. Position shown: "You ranked #X!"
