from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, Field
from src.db.mongodb import get_db
from src.models.score import ScoreDocument
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/api/leaderboard", tags=["leaderboard"])


class ScoreCreate(BaseModel):
    player_name: str = Field(default="Anonymous", max_length=30)
    moves: int = Field(gt=0, le=10000)
    time: int = Field(gt=0, le=86400)
    board_seed: str = Field(min_length=3, max_length=50)


@router.get("")
async def get_leaderboard(
    limit: int = Query(default=100, le=100),
    offset: int = Query(default=0, ge=0),
):
    db = get_db()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")

    cursor = db.leaderboard.find().sort([("moves", 1), ("time", 1)]).skip(offset).limit(limit)
    entries = []
    async for doc in cursor:
        entries.append({
            "id": str(doc["_id"]),
            "player_name": doc["player_name"],
            "moves": doc["moves"],
            "time": doc["time"],
            "board_seed": doc["board_seed"],
            "created_at": doc["created_at"].isoformat(),
        })

    total = await db.leaderboard.count_documents({})

    return {"entries": entries, "total": total}


@router.post("")
async def submit_score(score: ScoreCreate):
    db = get_db()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")

    doc = {
        "player_name": score.player_name or "Anonymous",
        "moves": score.moves,
        "time": score.time,
        "board_seed": score.board_seed,
        "created_at": datetime.utcnow(),
    }

    result = await db.leaderboard.insert_one(doc)

    # Calculate rank
    rank = await db.leaderboard.count_documents({
        "$or": [
            {"moves": {"$lt": score.moves}},
            {"moves": score.moves, "time": {"$lt": score.time}},
        ]
    })

    return {
        "success": True,
        "rank": rank + 1,
        "entry": {
            "id": str(result.inserted_id),
            "player_name": doc["player_name"],
            "moves": doc["moves"],
            "time": doc["time"],
            "board_seed": doc["board_seed"],
            "created_at": doc["created_at"].isoformat(),
        },
    }
