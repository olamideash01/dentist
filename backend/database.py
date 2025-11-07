from motor.motor_asyncio import AsyncIOMotorClient
import os

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL')
client = AsyncIOMotorClient(mongo_url)
db_instance = client[os.environ.get('DB_NAME', 'dental_clinic')]

async def get_db():
    """Get database instance"""
    return db_instance

async def close_db():
    """Close database connection"""
    client.close()
