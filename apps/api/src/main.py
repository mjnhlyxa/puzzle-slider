from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from src.db.mongodb import connect_db, close_db
from src.routes import leaderboard, games


@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_db()
    yield
    await close_db()


app = FastAPI(
    title="Puzzle Slider API",
    description="Backend API for 15-Puzzle Sliding Game",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(leaderboard.router)
app.include_router(games.router)


@app.get("/")
async def root():
    return {"message": "Puzzle Slider API", "version": "1.0.0"}


@app.get("/health")
async def health():
    return {"status": "ok"}
