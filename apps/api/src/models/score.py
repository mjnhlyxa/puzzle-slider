from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field


class ScoreDocument(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    player_name: str = Field(default="Anonymous", max_length=30)
    moves: int = Field(gt=0, le=10000)
    time: int = Field(gt=0, le=86400)
    board_seed: str = Field(min_length=3, max_length=50)
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        populate_by_name = True
