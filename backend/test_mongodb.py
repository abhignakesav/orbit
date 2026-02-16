"""
Test script to verify MongoDB Atlas connection
"""
from motor.motor_asyncio import AsyncIOMotorClient
import asyncio
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

MONGODB_URL = os.getenv('MONGODB_URL')
DATABASE_NAME = os.getenv('DATABASE_NAME')

async def test_connection():
    print("[TEST] Testing MongoDB Atlas Connection...")
    print(f"Database: {DATABASE_NAME}")
    print(f"Connection: {MONGODB_URL[:30]}...")

    try:
        # Create client
        client = AsyncIOMotorClient(MONGODB_URL)

        # Get database
        db = client[DATABASE_NAME]

        # Test connection by listing collections
        print("\n[WAIT] Connecting to MongoDB Atlas...")
        collections = await db.list_collection_names()

        print("[OK] SUCCESS: Connected to MongoDB Atlas!")
        print(f"\nDatabase: {DATABASE_NAME}")

        if collections:
            print(f"Existing collections: {', '.join(collections)}")
        else:
            print("No collections yet (will be created automatically)")

        # Test write operation
        print("\n[TEST] Testing write operation...")
        test_collection = db.test_connection
        result = await test_collection.insert_one({"test": "ORBIT platform", "status": "connected"})
        print(f"[OK] Write successful (ID: {result.inserted_id})")

        # Test read operation
        print("\n[TEST] Testing read operation...")
        doc = await test_collection.find_one({"test": "ORBIT platform"})
        print(f"[OK] Read successful: {doc}")

        # Clean up test document
        await test_collection.delete_one({"test": "ORBIT platform"})
        print("[OK] Cleanup successful")

        print("\n" + "="*50)
        print("[SUCCESS] MongoDB Atlas is fully configured and working!")
        print("="*50)

        # Close connection
        client.close()

    except Exception as e:
        print(f"\n[ERROR] ERROR: {str(e)}")
        print("\nTroubleshooting:")
        print("1. Check if MongoDB Atlas cluster is active")
        print("2. Verify network access settings allow your IP")
        print("3. Confirm username/password are correct")
        print("4. Check internet connection")
        return False

    return True

if __name__ == "__main__":
    asyncio.run(test_connection())
