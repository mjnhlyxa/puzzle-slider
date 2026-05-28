from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from src.db.mongodb import get_db
from src.models.game import GameDocument
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/api/games", tags=["games"])


class GameCreate(BaseModel):
    player_id: str
    board: list[list[int]]
    moves: int = 0
    time: int = 0
    board_seed: str
    status: str = "active"


class GameUpdate(BaseModel):
    board: list[list[int]]
    moves: int
    time: int
    status: str = "active"


@router.post("")
async def create_game(game: GameCreate):
    db = get_db()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")

    doc = {
        "player_id": game.player_id,
        "board": game.board,
        "moves": game.moves,
        "time": game.time,
        "status": game.status,
        "board_seed": game.board_seed,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow(),
    }

    result = await db.games.insert_one(doc)

    return {
        "success": True,
        "id": str(result.inserted_id),
        "created_at": doc["created_at"].isoformat(),
    }


@router.get("/{game_id}")
async def get_game(game_id: str):
    db = get_db()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")

    try:
        doc = await db.games.find_one({"_id": ObjectId(game_id)})
    except Exception:
        raise HTTPException(status_code=404, detail="Game not found")

    if doc is None:
        raise HTTPException(status_code=404, detail="Game not found")

    return {
        "id": str(doc["_id"]),
        "player_id": doc["player_id"],
        "board": doc["board"],
        "moves": doc["moves"],
        "time": doc["time"],
        "status": doc["status"],
        "board_seed": doc["board_seed"],
        "created_at": doc["created_at"].isoformat(),
        "updated_at": doc["updated_at"].isoformat(),
    }


@router.put("/{game_id}")
async def update_game(game_id: str, game: GameUpdate):
    db = get_db()
    if db is None:
        raise HTTPException(status_code=500, detail="Database not connected")

    try:
        obj_id = ObjectId(game_id)
    except Exception:
        raise HTTPException(status_code=404, detail="Game not found")

    result = await db.games.update_one(
        {"_id": obj_id},
        {
            "$set": {
                "board": game.board,
                "moves": game.moves,
                "time": game.time,
                "status": game.status,
                "updated_at": datetime.utcnow(),
            }
        },
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Game not found")

    return {"success": True}
