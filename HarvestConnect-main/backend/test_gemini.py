import os
import asyncio
import logging
from dotenv import load_dotenv
from meal_planner import generate_meal_plan

# 2026 Verification Script
async def test_gen():
    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY")
    print(f"DEBUG: GEMINI_API_KEY present: {api_key is not None}")
    
    profile = {
        "family_size": 2,
        "cuisine_preferences": ["Indian"],
        "weekly_budget": 50,
        "has_refrigeration": False
    }
    
    try:
        print("Attempting to generate meal plan with Unified SDK...")
        plan = await generate_meal_plan(profile)
        
        # Check if it's the fallback
        if plan['days'][0]['breakfast']['name'] == "Oatmeal with Banana & Honey":
            print("--- RESULT: System used FALLBACK plan ---")
            if os.path.exists("gen_error.txt"):
                with open("gen_error.txt", "r") as f:
                    print(f"Last Error Found:\n{f.read()}")
        else:
            print("--- RESULT: SUCCESS! AI Generated Plan Received ---")
            print(f"Meal 1: {plan['days'][0]['breakfast']['name']}")
            
    except Exception as e:
        print(f"CRITICAL TEST ERROR: {e}")

if __name__ == "__main__":
    asyncio.run(test_gen())
