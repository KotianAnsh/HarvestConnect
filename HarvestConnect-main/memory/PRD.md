# HarvestConnect - PRD

## Original Problem Statement
AI-Driven Fridge-Free Meal Planning and Demand-Based Crop Recommendation System. A closed-loop sustainable food system connecting households and farmers through AI-powered planning. 5 modules: Household Profile, AI Meal Planner, Grocery List + Preservation Engine, Demand Aggregation, Farmer Decision Support.

## Architecture
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI
- **Backend**: FastAPI + MongoDB (Motor async driver)
- **AI Layer**: Gemini 2.5 Flash via Emergent LLM Key (emergentintegrations)
- **Auth**: JWT-based (bcrypt + PyJWT)
- **Design**: Organic/Earthy theme - Fraunces (headings) + Manrope (body)

## User Personas
1. **Household User**: Plans weekly meals, wants to reduce food waste, may live without refrigeration
2. **Farmer User**: Needs demand visibility, wants crop planning advice based on local consumption

## Core Requirements
- Personalized 7-day AI meal planning (breakfast/lunch/dinner)
- Fridge-free preservation guidance (rule-based knowledge base)
- Smart grocery lists with pantry deductions
- Crop demand aggregation from household consumption data
- Farmer crop recommendations based on demand + land + season
- Harvest timing guidance

## What's Been Implemented (March 2026)
### Backend (FastAPI)
- JWT auth (register, login, token verification)
- Household profile CRUD (family, health, budget, pantry)
- AI meal plan generation (Gemini 2.5 Flash with fallback)
- Grocery list aggregation with pantry deductions
- Preservation guide (25+ ingredients, rule-based)
- Demand aggregation engine (ingredient-to-crop mapping)
- Farmer profile CRUD
- Crop recommendations (rule-based, 15 crops)
- Harvest timing calculator
- Post-harvest preservation tips

### Frontend (React)
- Landing page (hero, features, how-it-works, CTA)
- Auth page (login/register with role selection)
- Household profile setup (5-step wizard)
- Household dashboard (today's meals, quick actions, cost, waste tips)
- 7-day meal plan view (expandable meals with instructions)
- Grocery list (categorized: to-buy vs in-pantry)
- Preservation guide (sorted by spoilage risk, filterable)
- Farmer dashboard (demand chart, stats, breakdown table)
- Crop recommendations (acreage allocation, yield, water needs)
- Harvest planning (planting & harvest windows timeline)
- Post-harvest tips page
- Farmer setup page

## Prioritized Backlog
### P0 (Done)
- All 5 core modules implemented end-to-end
- JWT auth with role-based routing
- AI meal plan generation (Gemini)
- Full household + farmer flows

### P1 (Next)
- Meal plan sharing/export (PDF/print)
- Seasonal ingredient calendar
- Multi-week plan history with trends
- Enhanced demand trends with historical comparison

### P2 (Later)
- Community features (shared recipes, local food networks)
- Mobile-optimized PWA support
- Notification system for pantry item expiry
- Regional crop database expansion
- Multi-language support
- Cooperative farming group features

## Next Tasks
1. Add meal plan PDF export
2. Implement ingredient cost estimation with real pricing
3. Add seasonal produce calendar
4. Build demand trend visualization with week-over-week comparison
5. Add recipe favoriting / meal plan customization
