from motor.motor_asyncio import AsyncIOMotorClient
import os

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL')
_client = None
_db_instance = None

def get_client():
    """Get or create MongoDB client"""
    global _client, _db_instance
    if _client is None:
        _client = AsyncIOMotorClient(mongo_url)
        _db_instance = _client[os.environ.get('DB_NAME', 'dental_clinic')]
    return _client, _db_instance

async def get_db():
    """Get database instance"""
    _, db = get_client()
    return db

async def close_db():
    """Close database connection"""
    global _client
    if _client is not None:
        _client.close()
