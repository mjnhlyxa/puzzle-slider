from motor.motor_asyncio import AsyncIOMotorClient
from src.config import settings

client: AsyncIOMotorClient | None = None
db = None


async def connect_db():
    global client, db
    client = AsyncIOMotorClient(settings.mongodb_uri)
    db = client[settings.database_name]


async def close_db():
    global client
    if client:
        client.close()


def get_db():
    return db
