import mock_emergent  # Must be first to mock emergentintegrations
from fastapi import FastAPI, APIRouter, Depends, HTTPException, Request
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from sqlalchemy.orm import Session

from auth import hash_password, verify_password, create_token, get_current_user
from meal_planner import generate_meal_plan
from preservation_data import get_preservation_info, map_ingredient_to_crop
from demand_engine import aggregate_demand, extract_ingredients_from_plan, convert_to_kg
from crop_recommender import recommend_crops, get_harvest_timing, get_current_season, CROP_DATABASE
from database import SessionLocal, init_db, User, HouseholdProfile, FarmerProfile, MealPlan, Demand, get_db

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Initialize SQLite Database
init_db()

app = FastAPI(title="HarvestConnect API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ── Pydantic Models ──────────────────────────────────────────

class RegisterRequest(BaseModel):
    email: str
    password: str
    name: str
    role: str = "household"  # "household" or "farmer"

class LoginRequest(BaseModel):
    email: str
    password: str

class HouseholdProfileUpdate(BaseModel):
    family_size: int = 2
    age_groups: List[str] = ["adults"]
    allergies: List[str] = []
    dietary_restrictions: List[str] = []
    medical_conditions: List[str] = []
    cuisine_preferences: List[str] = ["general"]
    cooking_time: str = "moderate"
    weekly_budget: float = 50.0
    pantry_items: List[str] = []
    has_refrigeration: bool = False
    storage_capacity: str = "moderate"

class FarmerProfileUpdate(BaseModel):
    farm_name: str = ""
    land_size: float = 1.0
    location: str = ""
    current_crops: List[str] = []
    soil_type: str = "loamy"
    irrigation: str = "rainfed"
    season: str = ""


# ── Auth Routes ──────────────────────────────────────────────

@api_router.post("/auth/register")
async def register(req: RegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == req.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    user_id = str(uuid.uuid4())
    user_doc = User(
        id=user_id,
        email=req.email,
        password_hash=hash_password(req.password),
        name=req.name,
        role=req.role,
        created_at=datetime.now(timezone.utc).isoformat(),
        profile_completed=False
    )
    db.add(user_doc)
    db.commit()

    token = create_token(user_id, req.role)
    return {
        "token": token,
        "user": {
            "id": user_id, "email": req.email,
            "name": req.name, "role": req.role,
            "profile_completed": False
        }
    }


@api_router.post("/auth/login")
async def login(req: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == req.email).first()
    if not user or not verify_password(req.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_token(user.id, user.role)
    return {
        "token": token,
        "user": {
            "id": user.id, "email": user.email,
            "name": user.name, "role": user.role,
            "profile_completed": user.profile_completed
        }
    }


@api_router.get("/auth/me")
async def get_me(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.id == current_user["user_id"]).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {
        "user": {
            "id": user.id, "email": user.email,
            "name": user.name, "role": user.role,
            "profile_completed": user.profile_completed
        }
    }


# ── Household Profile Routes ────────────────────────────────

@api_router.get("/household/profile")
async def get_household_profile(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(HouseholdProfile).filter(HouseholdProfile.user_id == current_user["user_id"]).first()
    return {"profile": profile}


@api_router.put("/household/profile")
async def update_household_profile(
    profile_data: HouseholdProfileUpdate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    profile = db.query(HouseholdProfile).filter(HouseholdProfile.user_id == current_user["user_id"]).first()
    if not profile:
        profile = HouseholdProfile(user_id=current_user["user_id"])
        db.add(profile)
    
    for key, value in profile_data.model_dump().items():
        setattr(profile, key, value)
    
    profile.updated_at = datetime.now(timezone.utc).isoformat()
    
    user = db.query(User).filter(User.id == current_user["user_id"]).first()
    user.profile_completed = True
    
    db.commit()
    db.refresh(profile)
    return {"message": "Profile updated", "profile": profile}


# ── Meal Plan Routes ────────────────────────────────────────

@api_router.post("/meal-plan/generate")
async def create_meal_plan(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(HouseholdProfile).filter(HouseholdProfile.user_id == current_user["user_id"]).first()
    if not profile:
        raise HTTPException(status_code=400, detail="Please complete your household profile first")

    # Call AI logic
    # Note: update_farmer_demand is now called WITHIN generate_meal_plan
    plan_data = await generate_meal_plan(profile.__dict__)

    plan_id = str(uuid.uuid4())
    plan_doc = MealPlan(
        id=plan_id,
        user_id=current_user["user_id"],
        plan_data=plan_data,
        week_start=datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        created_at=datetime.now(timezone.utc).isoformat()
    )
    db.add(plan_doc)
    db.commit()

    return {"plan_id": plan_id, "plan": plan_data}


@api_router.get("/farmer/demand")
async def get_farmer_demand(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    """API for the Farmer Dashboard to see aggregated demand signal."""
    demand_records = db.query(Demand).all()
    return {
        "demand": [
            {"item": d.crop, "total_kg": round(d.total_kg, 2), "households": d.household_count}
            for d in demand_records
        ]
    }


@api_router.get("/meal-plan/current")
async def get_current_meal_plan(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    plan = db.query(MealPlan).filter(MealPlan.user_id == current_user["user_id"]).order_by(MealPlan.created_at.desc()).first()
    if not plan:
        return {"plan": None}
    return {"plan_id": plan.id, "plan": plan.plan_data, "week_start": plan.week_start}


@api_router.get("/meal-plan/history")
async def get_meal_plan_history(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    plans = db.query(MealPlan).filter(MealPlan.user_id == current_user["user_id"]).order_by(MealPlan.created_at.desc()).limit(20).all()
    return {"plans": [{"id": p.id, "week_start": p.week_start, "created_at": p.created_at} for p in plans]}


# ── Grocery List Routes ─────────────────────────────────────

@api_router.get("/grocery-list/current")
async def get_grocery_list(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    plan = db.query(MealPlan).filter(MealPlan.user_id == current_user["user_id"]).order_by(MealPlan.created_at.desc()).first()
    if not plan:
        return {"grocery_list": [], "total_cost": 0}

    profile = db.query(HouseholdProfile).filter(HouseholdProfile.user_id == current_user["user_id"]).first()
    pantry = set(item.lower() for item in (profile.pantry_items if profile and profile.pantry_items else []))

    ingredients = extract_ingredients_from_plan(plan.plan_data)

    # Aggregate by ingredient
    aggregated = {}
    for ing in ingredients:
        name = ing.get("name", "").lower().strip()
        if not name:
            continue
        try:
            qty = float(ing.get("quantity", 0))
        except (ValueError, TypeError):
            qty = 1.0
        unit = ing.get("unit", "piece") or "piece"

        if name in aggregated:
            aggregated[name]["quantity"] += qty
        else:
            aggregated[name] = {
                "name": ing.get("name", name),
                "quantity": qty,
                "unit": unit,
                "in_pantry": any(p in name or name in p for p in pantry)
            }

    grocery_list = sorted(aggregated.values(), key=lambda x: x["name"])
    total_cost = plan.plan_data.get("total_cost_estimate", 0)

    return {
        "grocery_list": grocery_list,
        "total_cost": total_cost,
        "plan_id": plan.id,
        "items_in_pantry": sum(1 for g in grocery_list if g["in_pantry"]),
        "items_to_buy": sum(1 for g in grocery_list if not g["in_pantry"])
    }


# ── Preservation Routes ─────────────────────────────────────

@api_router.get("/preservation/current")
async def get_preservation_guide(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    plan = db.query(MealPlan).filter(MealPlan.user_id == current_user["user_id"]).order_by(MealPlan.created_at.desc()).first()
    if not plan:
        return {"preservation_tips": []}

    ingredients = extract_ingredients_from_plan(plan.plan_data)

    seen = set()
    preservation_tips = []
    for ing in ingredients:
        name = ing["name"].lower()
        if name not in seen:
            seen.add(name)
            info = get_preservation_info(name)
            preservation_tips.append(info)

    # Sort by spoilage risk (most perishable first)
    risk_order = {"very high": 0, "high": 1, "medium": 2, "low": 3, "very low": 4}
    preservation_tips.sort(key=lambda x: risk_order.get(x.get("spoilage_risk", "medium"), 2))

    return {"preservation_tips": preservation_tips, "plan_id": plan.id}


# ── Demand Aggregation Routes ───────────────────────────────

@api_router.get("/demand/aggregate")
async def get_demand_aggregate(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    demand_records = db.query(Demand).all()
    unique_users = db.query(MealPlan.user_id).distinct().count()

    demand_list = [
        {"crop": d.crop, "total_kg": round(d.total_kg, 2), "household_count": d.household_count}
        for d in demand_records
    ]

    return {
        "demand": demand_list,
        "total_households": unique_users,
        "total_plans": db.query(MealPlan).count()
    }


@api_router.get("/demand/trends")
async def get_demand_trends_api(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    demand_records = db.query(Demand).order_by(Demand.total_kg.desc()).limit(15).all()
    
    trends = []
    for d in demand_records:
        trends.append({
            "crop": d.crop,
            "weekly_demand_kg": round(d.total_kg, 2),
            "household_count": d.household_count,
            "trend": "stable"
        })

    return {"trends": trends}


# ── Farmer Profile Routes ───────────────────────────────────

@api_router.get("/farmer/profile")
async def get_farmer_profile(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(FarmerProfile).filter(FarmerProfile.user_id == current_user["user_id"]).first()
    return {"profile": profile}


@api_router.put("/farmer/profile")
async def update_farmer_profile(
    profile_data: FarmerProfileUpdate,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    profile = db.query(FarmerProfile).filter(FarmerProfile.user_id == current_user["user_id"]).first()
    if not profile:
        profile = FarmerProfile(user_id=current_user["user_id"])
        db.add(profile)
    
    for key, value in profile_data.model_dump().items():
        setattr(profile, key, value)
    
    if not profile.season:
        profile.season = get_current_season()
    profile.updated_at = datetime.now(timezone.utc).isoformat()

    user = db.query(User).filter(User.id == current_user["user_id"]).first()
    user.profile_completed = True
    
    db.commit()
    db.refresh(profile)
    return {"message": "Farmer profile updated", "profile": profile}


@api_router.get("/farmer/recommendations")
async def get_farmer_recommendations(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    farmer = db.query(FarmerProfile).filter(FarmerProfile.user_id == current_user["user_id"]).first()
    if not farmer:
        raise HTTPException(status_code=400, detail="Please complete your farmer profile first")

    demand_records = db.query(Demand).all()
    demand_dict = {d.crop: {"total_kg": d.total_kg, "household_count": d.household_count} for d in demand_records}

    recommendations = recommend_crops(farmer.__dict__, demand_dict)
    return {"recommendations": recommendations, "season": farmer.season or get_current_season()}


@api_router.get("/farmer/harvest-timing")
async def get_harvest_timing_api(current_user: dict = Depends(get_current_user), db: Session = Depends(get_db)):
    farmer = db.query(FarmerProfile).filter(FarmerProfile.user_id == current_user["user_id"]).first()
    if not farmer:
        raise HTTPException(status_code=400, detail="Please complete your farmer profile first")

    demand_records = db.query(Demand).all()
    demand_dict = {d.crop: {"total_kg": d.total_kg, "household_count": d.household_count} for d in demand_records}

    recommendations = recommend_crops(farmer.__dict__, demand_dict)
    timings = get_harvest_timing(recommendations, farmer.season)

    return {"timings": timings, "season": farmer.season or get_current_season()}


@api_router.get("/farmer/post-harvest")
async def get_post_harvest_tips(current_user: dict = Depends(get_current_user)):
    tips = []
    for crop_name, info in CROP_DATABASE.items():
        tips.append({
            "crop": crop_name,
            "tips": info["post_harvest"]
        })
    return {"post_harvest_tips": tips}


# ── Health Check ────────────────────────────────────────────

@api_router.get("/")
async def root():
    return {"message": "HarvestConnect API is running (SQLite Mode)", "version": "1.1.0"}


# ── App Setup ───────────────────────────────────────────────

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
