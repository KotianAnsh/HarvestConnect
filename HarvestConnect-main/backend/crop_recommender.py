"""Rule-based crop recommendation engine for farmers."""
import logging

logger = logging.getLogger(__name__)

CROP_DATABASE = {
    "Tomato": {
        "growth_days": 75, "yield_per_acre_kg": 20000,
        "seasons": ["spring", "summer", "monsoon"],
        "water_needs": "moderate", "soil_types": ["loamy", "sandy loam", "clay loam"],
        "post_harvest": [
            "Sun dry excess tomatoes for off-season use",
            "Process into paste or sauce for longer shelf life",
            "Use evaporative cooling chambers for short-term bulk storage"
        ]
    },
    "Onion": {
        "growth_days": 120, "yield_per_acre_kg": 15000,
        "seasons": ["winter", "spring"],
        "water_needs": "low", "soil_types": ["loamy", "sandy loam"],
        "post_harvest": [
            "Cure onions in shade for 2 weeks before storage",
            "Store in mesh bags with good air circulation",
            "Use cooperative cold storage if available"
        ]
    },
    "Potato": {
        "growth_days": 90, "yield_per_acre_kg": 18000,
        "seasons": ["winter", "spring"],
        "water_needs": "moderate", "soil_types": ["sandy loam", "loamy"],
        "post_harvest": [
            "Cure in dark, humid conditions for 2 weeks",
            "Store in ventilated bins in cool dark rooms",
            "Sort regularly and remove sprouting potatoes"
        ]
    },
    "Spinach": {
        "growth_days": 40, "yield_per_acre_kg": 8000,
        "seasons": ["winter", "spring", "autumn"],
        "water_needs": "moderate", "soil_types": ["loamy", "clay loam"],
        "post_harvest": [
            "Harvest early morning for best freshness",
            "Blanch and sun-dry for extended storage",
            "Sell quickly - spinach has very short shelf life"
        ]
    },
    "Rice": {
        "growth_days": 120, "yield_per_acre_kg": 3000,
        "seasons": ["monsoon", "summer"],
        "water_needs": "high", "soil_types": ["clay", "clay loam"],
        "post_harvest": [
            "Dry paddy to 14% moisture before storage",
            "Use hermetic storage bags for long-term preservation",
            "Store in elevated, ventilated granaries"
        ]
    },
    "Lentils": {
        "growth_days": 100, "yield_per_acre_kg": 1200,
        "seasons": ["winter"],
        "water_needs": "low", "soil_types": ["loamy", "sandy loam"],
        "post_harvest": [
            "Dry thoroughly before storage",
            "Store in airtight containers with neem leaves",
            "Check regularly for pest infestation"
        ]
    },
    "Beans": {
        "growth_days": 60, "yield_per_acre_kg": 2500,
        "seasons": ["spring", "summer", "monsoon"],
        "water_needs": "moderate", "soil_types": ["loamy", "sandy loam"],
        "post_harvest": [
            "Dry pods on plant before harvest",
            "Shell and dry beans to 12% moisture",
            "Store in sealed containers with oxygen absorbers"
        ]
    },
    "Corn": {
        "growth_days": 80, "yield_per_acre_kg": 4000,
        "seasons": ["spring", "summer", "monsoon"],
        "water_needs": "moderate", "soil_types": ["loamy", "sandy loam"],
        "post_harvest": [
            "Dry corn on cob in sun for 1 week",
            "Shell and store kernels in airtight bins",
            "Use cooperative grain dryers if available"
        ]
    },
    "Bell Pepper": {
        "growth_days": 70, "yield_per_acre_kg": 12000,
        "seasons": ["spring", "summer"],
        "water_needs": "moderate", "soil_types": ["loamy", "sandy loam"],
        "post_harvest": [
            "Handle carefully to prevent bruising",
            "Sun-dry and grind into pepper powder",
            "Use evaporative cooling for market transport"
        ]
    },
    "Carrot": {
        "growth_days": 70, "yield_per_acre_kg": 10000,
        "seasons": ["winter", "spring", "autumn"],
        "water_needs": "moderate", "soil_types": ["sandy loam", "loamy"],
        "post_harvest": [
            "Remove tops immediately after harvest",
            "Store in damp sand in cool area",
            "Wash only before selling, not before storage"
        ]
    },
    "Sweet Potato": {
        "growth_days": 100, "yield_per_acre_kg": 12000,
        "seasons": ["spring", "summer", "monsoon"],
        "water_needs": "moderate", "soil_types": ["sandy loam", "loamy"],
        "post_harvest": [
            "Cure at 30C and 85% humidity for 5-7 days",
            "Store in well-ventilated bins",
            "Handle gently to prevent skin damage"
        ]
    },
    "Chickpeas": {
        "growth_days": 100, "yield_per_acre_kg": 1500,
        "seasons": ["winter"],
        "water_needs": "low", "soil_types": ["loamy", "sandy loam"],
        "post_harvest": [
            "Harvest when pods turn brown and dry",
            "Dry to 10% moisture before storage",
            "Store in airtight containers"
        ]
    },
    "Wheat": {
        "growth_days": 120, "yield_per_acre_kg": 2500,
        "seasons": ["winter"],
        "water_needs": "moderate", "soil_types": ["loamy", "clay loam"],
        "post_harvest": [
            "Dry grain to 12% moisture",
            "Use metal bins or grain bags for storage",
            "Add neem leaves for natural pest deterrent"
        ]
    },
    "Oats": {
        "growth_days": 90, "yield_per_acre_kg": 2000,
        "seasons": ["winter", "spring"],
        "water_needs": "moderate", "soil_types": ["loamy", "clay loam"],
        "post_harvest": [
            "Harvest when grain moisture is 12-14%",
            "Store in clean, dry bins",
            "Monitor for moisture and pests regularly"
        ]
    },
    "Garlic": {
        "growth_days": 150, "yield_per_acre_kg": 5000,
        "seasons": ["autumn", "winter"],
        "water_needs": "low", "soil_types": ["loamy", "sandy loam"],
        "post_harvest": [
            "Cure in shade for 2-3 weeks",
            "Braid and hang in ventilated area",
            "Store at low humidity for longest life"
        ]
    }
}

SEASON_MONTHS = {
    "winter": [12, 1, 2],
    "spring": [3, 4, 5],
    "summer": [6, 7, 8],
    "monsoon": [6, 7, 8, 9],
    "autumn": [9, 10, 11]
}


def get_current_season(month: int = None) -> str:
    from datetime import datetime, timezone
    if month is None:
        month = datetime.now(timezone.utc).month
    for season, months in SEASON_MONTHS.items():
        if month in months:
            return season
    return "spring"


def recommend_crops(farmer_profile: dict, demand_data: dict) -> list:
    """Generate crop recommendations based on farmer profile and demand data."""
    land_size = farmer_profile.get("land_size", 1.0)
    soil_type = farmer_profile.get("soil_type", "loamy")
    season = farmer_profile.get("season", get_current_season())

    # Filter crops suitable for farmer's conditions
    suitable_crops = []
    for crop_name, info in CROP_DATABASE.items():
        if season in info["seasons"] and soil_type in info["soil_types"]:
            demand_kg = demand_data.get(crop_name, {}).get("total_kg", 0)
            suitable_crops.append({
                "crop": crop_name,
                "demand_kg": demand_kg,
                "growth_days": info["growth_days"],
                "yield_per_acre": info["yield_per_acre_kg"],
                "water_needs": info["water_needs"],
                "post_harvest": info["post_harvest"]
            })

    # Sort by demand (highest first)
    suitable_crops.sort(key=lambda x: x["demand_kg"], reverse=True)

    # Allocate land proportionally based on demand
    total_demand = sum(c["demand_kg"] for c in suitable_crops) or 1
    recommendations = []
    remaining_land = land_size

    for crop in suitable_crops[:6]:  # Max 6 crop recommendations
        proportion = crop["demand_kg"] / total_demand if crop["demand_kg"] > 0 else 0.1
        allocated_acres = round(min(proportion * land_size, remaining_land), 2)
        if allocated_acres < 0.1:
            allocated_acres = 0.1
        remaining_land -= allocated_acres

        expected_yield = round(allocated_acres * crop["yield_per_acre"])

        recommendations.append({
            "crop": crop["crop"],
            "allocated_acres": allocated_acres,
            "expected_yield_kg": expected_yield,
            "growth_days": crop["growth_days"],
            "water_needs": crop["water_needs"],
            "demand_kg_weekly": crop["demand_kg"],
            "post_harvest_tips": crop["post_harvest"]
        })

        if remaining_land <= 0:
            break

    return recommendations


def get_harvest_timing(recommendations: list, season: str = None) -> list:
    """Calculate planting and harvest windows for recommended crops."""
    from datetime import datetime, timezone, timedelta

    if season is None:
        season = get_current_season()

    today = datetime.now(timezone.utc)
    timings = []

    for rec in recommendations:
        crop_name = rec["crop"]
        growth_days = rec.get("growth_days", 90)

        # Suggest planting within next 2 weeks
        plant_start = today + timedelta(days=7)
        plant_end = today + timedelta(days=21)
        harvest_start = plant_start + timedelta(days=growth_days)
        harvest_end = plant_end + timedelta(days=growth_days + 14)

        timings.append({
            "crop": crop_name,
            "plant_window_start": plant_start.strftime("%Y-%m-%d"),
            "plant_window_end": plant_end.strftime("%Y-%m-%d"),
            "expected_harvest_start": harvest_start.strftime("%Y-%m-%d"),
            "expected_harvest_end": harvest_end.strftime("%Y-%m-%d"),
            "growth_days": growth_days,
            "season": season,
            "notes": f"Plant {crop_name} within the next 2 weeks for optimal {season} harvest."
        })

    return timings
