import os
import asyncio
from dotenv import load_dotenv
from meal_planner import generate_meal_plan

async def test_gen():
    load_dotenv()
    profile = {
        "family_size": 2,
        "cuisine_preferences": ["Indian"],
        "weekly_budget": 50,
        "has_refrigeration": False
    }
    try:
        plan = await generate_meal_plan(profile)
        with open("error_log.txt", "w") as f:
            f.write("Plan generated successfully")
    except Exception as e:
        with open("error_log.txt", "w") as f:
            f.write(f"ERROR: {str(e)}")
            import traceback
            f.write("\n")
            f.write(traceback.format_exc())

if __name__ == "__main__":
    asyncio.run(test_gen())
