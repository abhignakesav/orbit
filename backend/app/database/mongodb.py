from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import MongoClient
from app.config import settings

class Database:
    client: AsyncIOMotorClient = None
    db = None

database = Database()

async def connect_to_mongo():
    """Connect to MongoDB"""
    database.client = AsyncIOMotorClient(settings.MONGODB_URL)
    database.db = database.client[settings.DATABASE_NAME]
    print(f"Connected to MongoDB: {settings.DATABASE_NAME}")

async def close_mongo_connection():
    """Close MongoDB connection"""
    database.client.close()
    print("Closed MongoDB connection")

def get_database():
    """Get database instance"""
    return database.db

# Collections
def get_users_collection():
    return database.db.users

def get_resumes_collection():
    return database.db.resumes

def get_jobs_collection():
    return database.db.jobs

def get_interviews_collection():
    return database.db.interviews

def get_applications_collection():
    return database.db.applications

def get_analytics_collection():
    return database.db.analytics
