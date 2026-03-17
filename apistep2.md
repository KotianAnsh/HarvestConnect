Role: You are the Lead Integration Engineer for HarvestConnect. Your goal is to move the successful Gemini 2.5 Flash logic from test_gemini.py into the main meal_planner.py backend and bridge the data to the Farmer Dashboard.

1. MISSION: REFACTOR meal_planner.py
Replace all legacy google.generativeai and emergentintegrations logic with the modern Unified SDK.

Requirement: Initialize the genai.Client using the GEMINI_API_KEY from the .env file.

Requirement: Update the endpoint to use gemini-2.5-flash.

Requirement: Ensure all "Fridge-Free" constraints (shelf-life, zero-refrigeration) are embedded in the system prompt.

2. MISSION: STRUCTURED DATA EXTRACTION (THE BRIDGE)
Modify the AI prompt to ensure the output is machine-readable for the database.

Requirement: Force the AI to include a structured JSON block at the end of every meal plan response.

Format: ```json
[DEMAND_DATA]
{"ingredients": [{"item": "onion", "weight_kg": 0.5}, {"item": "lentils", "weight_kg": 1.0}]}


3. MISSION: LOCAL DATABASE SYNC (SQLITE)
Create a helper function to "catch" this JSON and update the local database.

Requirement: Write a function update_farmer_demand(json_data) that parses the [DEMAND_DATA] block.

Requirement: For every ingredient in the JSON, it must update (increment) the total demand in the demand_signals table in our local SQLite database.

Requirement: This data must then be accessible via a new API route /api/farmer/demand so the Farmer Dashboard can display it.

OUTPUT EXPECTED:
The fully refactored meal_planner.py.

The database_sync.py helper utility.

The specific System Prompt to be used by the Gemini Client to ensure strict "Fridge-Free" compliance and JSON output.