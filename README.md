# 15-Puzzle Sliding Game

A classic 15-puzzle sliding tile game built with Bun monorepo.

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend**: FastAPI (Python) + Motor (async MongoDB driver)
- **Database**: MongoDB Atlas M0 (10.60.184.61:27017)
- **Package Manager**: Bun

## Project Structure

```
puzzle-slider/
├── apps/
│   ├── web/           # Next.js frontend (port 3000)
│   └── api/           # FastAPI backend (port 8000)
├── package.json       # Bun workspace root
└── README.md
```

## Setup

### Prerequisites

- Bun installed
- Python 3.10+
- MongoDB Atlas M0 cluster

### Install Dependencies

```bash
# Install root workspace
bun install

# Install frontend dependencies
cd apps/web && bun install

# Install backend dependencies
cd apps/api && pip install -r requirements.txt
```

### Environment Variables

Frontend (.env.local):
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Backend (.env):
```
MONGODB_URI=mongodb://10.60.184.61:27017/puzzle_slider
DATABASE_NAME=puzzle_slider
```

## Running Development

```bash
# Run frontend (from project root)
bun run dev:web

# Run backend (separate terminal)
cd apps/api && uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

## Features

- 4x4 sliding puzzle with numbered tiles
- Solvable puzzle generation (parity check)
- Move counter and timer
- Win detection with celebration modal
- Global leaderboard (FastAPI + MongoDB)
- Shareable puzzle URLs (base64 encoded)
- Responsive mobile design
- Anonymous player tracking (localStorage UUID)

## API Endpoints

### Leaderboard
- `GET /api/leaderboard?limit=100&offset=0` — Get top scores
- `POST /api/leaderboard` — Submit a score

### Games
- `POST /api/games` — Create new game
- `GET /api/games/{id}` — Get game by ID
- `PUT /api/games/{id}` — Update game state

## Deployment

- Frontend: Vercel (auto-deploy from GitHub)
- Backend: Railway or Render (Python runner)
- Database: MongoDB Atlas (already provisioned)
