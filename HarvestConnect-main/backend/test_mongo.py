from motor.motor_asyncio import AsyncIOMotorClient
import asyncio
import os

async def test_mongo():
    mongo_url = 'mongodb://localhost:27017'
    print(f"Connecting to {mongo_url}...")
    client = AsyncIOMotorClient(mongo_url, serverSelectionTimeoutMS=2000)
    try:
        await client.admin.command('ping')
        print("✅ MongoDB is UP and reachable.")
    except Exception as e:
        print(f"❌ MongoDB is DOWN or unreachable: {e}")

if __name__ == "__main__":
    asyncio.run(test_mongo())
