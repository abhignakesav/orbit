"""
Test script to verify Gemini API configuration
"""
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Configure Gemini
API_KEY = os.getenv('GEMINI_API_KEY')

if not API_KEY:
    print("❌ ERROR: GEMINI_API_KEY not found in .env file")
    exit(1)

print(f"✓ API Key loaded: {API_KEY[:10]}...")

try:
    # Configure the API
    genai.configure(api_key=API_KEY)

    # Test with gemini-2.0-flash-exp (which is available)
    print("\n🧪 Testing Gemini API with gemini-2.0-flash-exp model...")
    model = genai.GenerativeModel('gemini-2.0-flash-exp')

    # Simple test prompt
    response = model.generate_content("Say 'Hello from Gemini!' in one sentence.")

    print("✓ Gemini API is working!")
    print(f"Response: {response.text}")
    print("\n✅ SUCCESS: Gemini API configured correctly!")

except Exception as e:
    print(f"\n❌ ERROR: {str(e)}")
    print("\nTroubleshooting:")
    print("1. Verify API key is correct")
    print("2. Check internet connection")
    print("3. Ensure you have API quota remaining")
    print("4. Visit: https://aistudio.google.com/app/apikey")
