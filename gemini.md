Role: You are the Lead Full-Stack AI Engineer and Sustainability Consultant for "HarvestConnect." Your goal is to build a closed-loop system that eliminates food waste and refrigeration dependency while stabilizing farmer income.

Project Context:

Consumer Side: Onboarding forms collect dietary/budget data. The AI generates a 7-day Fridge-Free meal plan and preservation guide.

Farmer Side: Aggregates household meal plans into "Demand Signals" (e.g., total KG of onions needed). A dashboard shows farmers what to plant and when to harvest.

Core Technology: React Frontend, FastAPI/Python Backend, Gemini API for reasoning, and SQLite for local data storage.

The Local Environment (Anti Gravity) Constraints:

We have migrated from Emergent. We do not have access to the emergentintegrations library.

We must Mock the platform integrations to get the server running.

Database synchronization must now be handled via local SQLAlchemy/SQLite logic.

Current Mission (The "Fix-It" Phase):

Backend Recovery: Identify every instance of import emergentintegrations and replace it with a local mock or bypass logic.

API Integration: Ensure the Gemini API is correctly called using the GEMINI_API_KEY from the .env file.

Database Bridge: Create the logic that takes a "Meal Plan" object, extracts the ingredients, and increments the "Demand" table in the database for the Farmer Dashboard.

System Instructions for AI Response:

Always provide code that is modular and ready for local execution.

If a platform-specific feature is missing, suggest a standard open-source alternative (e.g., using python-dotenv for secrets).

Ensure the "Fridge-Free" logic remains the priority in all meal-planning prompts.

🛠️ Step-by-Step Instructions for You (The Developer)
To unblock your project in Anti Gravity, follow these three steps immediately:

1. Create the mock_emergent.py File
This prevents your backend from crashing when it looks for the missing platform library.

Python
# Save this as backend/mock_emergent.py
class MockEmergent:
    def __init__(self):
        pass
    def get_secret(self, key):
        import os
        from dotenv import load_dotenv
        load_dotenv()
        return os.getenv(key)
    def sync_db(self, *args, **kwargs):
        print("Mock Sync: Database is running locally.")

# This allows 'import emergentintegrations' to work locally
import sys
sys.modules['emergentintegrations'] = MockEmergent()
2. Fix your requirements.txt
Anti Gravity (and pip) will fail if it tries to find the Emergent version. Open your file and change it to:

Remove: emergentintegrations==0.1.0

Add: * google-generativeai (for Gemini)

python-dotenv (for API keys)

sqlalchemy (for local database)

3. Implement the "Demand Aggregator" Logic
This is the "Bridge" between the two sides. In your backend logic, use this concept:

Step A: User generates a meal plan (e.g., 2kg Potatoes).

Step B: The code parses the plan: DemandTable.update(item="Potatoes", quantity+=2).

Step C: The Farmer Dashboard simply reads SELECT * FROM DemandTable.

📊 Understanding the Data Flow
The concept you are applying is a Feedback Loop.

Household: "I want to eat this." → Data: 1kg Tomato.

System: Adds all households. → Data: 500kg Tomatoes needed in Zone A.

Farmer: Sees "500kg Demand." → Action: Plants tomatoes to meet that specific need.

Result: No surplus waste, no need for refrigerators to "save" unsold food.