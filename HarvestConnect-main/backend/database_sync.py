from sqlalchemy.orm import Session
from database import SessionLocal, Demand
import json
import logging

logger = logging.getLogger(__name__)

def update_farmer_demand(demand_json: dict):
    """
    Parses the [DEMAND_DATA] block and updates the local SQLite database.
    Format of demand_json: {"ingredients": [{"item": "onion", "weight_kg": 0.5}, ...]}
    """
    db = SessionLocal()
    try:
        ingredients = demand_json.get("ingredients", [])
        for ing in ingredients:
            item = ing.get("item", "").lower().strip()
            weight = float(ing.get("weight_kg", 0.0))
            
            if not item or weight <= 0:
                continue
                
            # Try to find existing entry
            db_demand = db.query(Demand).filter(Demand.crop == item).first()
            if db_demand:
                db_demand.total_kg += weight
                db_demand.household_count += 1
            else:
                new_demand = Demand(
                    crop=item,
                    total_kg=weight,
                    household_count=1
                )
                db.add(new_demand)
        
        db.commit()
        logger.info(f"Successfully updated demand for {len(ingredients)} items.")
    except Exception as e:
        db.rollback()
        logger.error(f"Error updating farmer demand: {e}")
        raise e
    finally:
        db.close()
