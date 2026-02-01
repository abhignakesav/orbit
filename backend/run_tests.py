"""
Run all tests to verify complete setup
"""
import asyncio
import sys

print("="*60)
print("ORBIT Platform - Setup Verification")
print("="*60)
print()

# Test 1: Check environment variables
print("[1/3] Checking environment variables...")
import os
from dotenv import load_dotenv

load_dotenv()

required_vars = ['MONGODB_URL', 'DATABASE_NAME', 'GEMINI_API_KEY']
all_set = True

for var in required_vars:
    value = os.getenv(var)
    if value:
        masked_value = value[:15] + "..." if len(value) > 15 else value
        print(f"  ✓ {var}: {masked_value}")
    else:
        print(f"  ✗ {var}: NOT SET")
        all_set = False

if not all_set:
    print("\n❌ Some environment variables are missing!")
    sys.exit(1)

print("  ✅ All environment variables configured\n")

# Test 2: MongoDB Connection
print("[2/3] Testing MongoDB Atlas connection...")
try:
    from motor.motor_asyncio import AsyncIOMotorClient

    async def quick_mongo_test():
        client = AsyncIOMotorClient(os.getenv('MONGODB_URL'), serverSelectionTimeoutMS=5000)
        await client.server_info()
        client.close()
        return True

    result = asyncio.run(quick_mongo_test())
    print("  ✅ MongoDB Atlas connected successfully\n")
except Exception as e:
    print(f"  ❌ MongoDB connection failed: {str(e)}\n")
    sys.exit(1)

# Test 3: Gemini API
print("[3/3] Testing Gemini API...")
try:
    import google.generativeai as genai

    genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
    model = genai.GenerativeModel('gemini-2.0-flash-exp')

    response = model.generate_content("Say 'API works!' in 2 words.")
    print(f"  ✓ Response: {response.text.strip()}")
    print("  ✅ Gemini API working correctly\n")
except Exception as e:
    print(f"  ❌ Gemini API failed: {str(e)}\n")
    sys.exit(1)

# All tests passed
print("="*60)
print("✅ ALL TESTS PASSED - ORBIT Platform is ready!")
print("="*60)
print()
print("Next steps:")
print("1. Start backend: uvicorn app.main:app --reload")
print("2. Start frontend: cd ../frontend && npm start")
print()
