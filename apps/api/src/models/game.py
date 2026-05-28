from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field
from typing import List


class GameDocument(BaseModel):
    id: Optional[str] = Field(None, alias="_id")
    player_id: str
    board: List[List[int]]
    moves: int = 0
    time: int = 0
    status: str = "active"
    board_seed: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    completed_at: Optional[datetime] = None

    class Config:
        populate_by_name = True
