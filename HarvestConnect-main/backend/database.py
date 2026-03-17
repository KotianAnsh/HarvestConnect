from sqlalchemy import create_engine, Column, String, Integer, Float, Boolean, JSON, ForeignKey, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import datetime
import uuid

SQLALCHEMY_DATABASE_URL = "sqlite:///./harvest_connect.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    name = Column(String)
    role = Column(String)
    created_at = Column(String)
    profile_completed = Column(Boolean, default=False)

class HouseholdProfile(Base):
    __tablename__ = "household_profiles"
    user_id = Column(String, ForeignKey("users.id"), primary_key=True)
    family_size = Column(Integer, default=2)
    age_groups = Column(JSON)
    allergies = Column(JSON)
    dietary_restrictions = Column(JSON)
    medical_conditions = Column(JSON)
    cuisine_preferences = Column(JSON)
    cooking_time = Column(String)
    weekly_budget = Column(Float)
    pantry_items = Column(JSON)
    has_refrigeration = Column(Boolean, default=False)
    storage_capacity = Column(String)
    updated_at = Column(String)

class FarmerProfile(Base):
    __tablename__ = "farmer_profiles"
    user_id = Column(String, ForeignKey("users.id"), primary_key=True)
    farm_name = Column(String)
    land_size = Column(Float)
    location = Column(String)
    current_crops = Column(JSON)
    soil_type = Column(String)
    irrigation = Column(String)
    season = Column(String)
    updated_at = Column(String)

class MealPlan(Base):
    __tablename__ = "meal_plans"
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    plan_data = Column(JSON)
    week_start = Column(String)
    created_at = Column(String)

class Demand(Base):
    __tablename__ = "demand"
    crop = Column(String, primary_key=True, index=True)
    total_kg = Column(Float, default=0.0)
    household_count = Column(Integer, default=0)

def init_db():
    Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
