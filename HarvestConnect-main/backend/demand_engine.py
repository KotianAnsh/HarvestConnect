"""Demand aggregation engine - converts meal plans to crop demand signals."""
import logging
from preservation_data import map_ingredient_to_crop

logger = logging.getLogger(__name__)

# Average weight per unit for estimation
UNIT_TO_KG = {
    "g": 0.001,
    "kg": 1.0,
    "ml": 0.001,
    "l": 1.0,
    "piece": 0.15,
    "pieces": 0.15,
    "slices": 0.03,
    "slice": 0.03,
    "tbsp": 0.015,
    "tsp": 0.005,
    "clove": 0.005,
    "cloves": 0.005,
    "pinch": 0.001,
    "cup": 0.24,
}


def extract_ingredients_from_plan(meal_plan: dict) -> list:
    """Extract all ingredients from a meal plan with quantities."""
    ingredients = []
    for day in meal_plan.get("days", []):
        for meal_type in ["breakfast", "lunch", "dinner"]:
            meal = day.get(meal_type, {})
            for ing in meal.get("ingredients", []):
                ingredients.append(ing)
    return ingredients


def convert_to_kg(quantity_str: str, unit: str) -> float:
    """Convert ingredient quantity to kg."""
    try:
        qty = float(quantity_str)
    except (ValueError, TypeError):
        qty = 1.0
    multiplier = UNIT_TO_KG.get(unit.lower(), 0.1)
    return qty * multiplier


def aggregate_demand(meal_plans: list) -> dict:
    """Aggregate ingredient demand across all meal plans into crop demand."""
    crop_demand = {}

    for plan in meal_plans:
        plan_data = plan.get("plan_data", plan)
        ingredients = extract_ingredients_from_plan(plan_data)

        for ing in ingredients:
            name = ing.get("name", "unknown")
            crop = map_ingredient_to_crop(name)
            kg = convert_to_kg(ing.get("quantity", "1"), ing.get("unit", "piece"))

            if crop not in crop_demand:
                crop_demand[crop] = {"total_kg": 0, "household_count": 0, "crop": crop}
            crop_demand[crop]["total_kg"] += kg

    # Count unique households per crop
    for plan in meal_plans:
        plan_data = plan.get("plan_data", plan)
        crops_in_plan = set()
        for ing in extract_ingredients_from_plan(plan_data):
            crops_in_plan.add(map_ingredient_to_crop(ing.get("name", "")))
        for crop in crops_in_plan:
            if crop in crop_demand:
                crop_demand[crop]["household_count"] += 1

    # Round values
    for crop in crop_demand:
        crop_demand[crop]["total_kg"] = round(crop_demand[crop]["total_kg"], 2)

    # Sort by demand
    sorted_demand = dict(
        sorted(crop_demand.items(), key=lambda x: x[1]["total_kg"], reverse=True)
    )
    return sorted_demand


def get_demand_trends(historical_demands: list) -> list:
    """Generate simple demand trends from historical data."""
    if not historical_demands:
        return []

    crop_history = {}
    for entry in historical_demands:
        week = entry.get("week", "unknown")
        for crop, data in entry.get("demand", {}).items():
            if crop not in crop_history:
                crop_history[crop] = []
            crop_history[crop].append({
                "week": week,
                "kg": data.get("total_kg", 0)
            })

    trends = []
    for crop, history in crop_history.items():
        if len(history) >= 2:
            recent = history[-1]["kg"]
            previous = history[-2]["kg"]
            change_pct = ((recent - previous) / max(previous, 0.01)) * 100
            trend = "rising" if change_pct > 5 else "falling" if change_pct < -5 else "stable"
        else:
            trend = "new"
            change_pct = 0

        trends.append({
            "crop": crop,
            "trend": trend,
            "change_percent": round(change_pct, 1),
            "history": history
        })

    return sorted(trends, key=lambda x: abs(x["change_percent"]), reverse=True)
