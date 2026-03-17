"""Rule-based preservation knowledge base for fridge-free living."""

PRESERVATION_DATABASE = {
    "tomato": {
        "shelf_life_days": 5, "spoilage_risk": "high",
        "methods": [
            {"technique": "Sun Drying", "description": "Slice tomatoes thinly and dry in direct sunlight for 2-3 days. Store in airtight containers.", "extended_life": "6 months"},
            {"technique": "Pickling", "description": "Preserve in vinegar brine with salt and spices.", "extended_life": "3 months"},
            {"technique": "Tomato Paste", "description": "Cook down and concentrate into paste. Store in sealed jars.", "extended_life": "2 months"}
        ]
    },
    "onion": {
        "shelf_life_days": 30, "spoilage_risk": "low",
        "methods": [
            {"technique": "Hanging Storage", "description": "Hang in mesh bags in a cool, dry, well-ventilated area.", "extended_life": "3 months"},
            {"technique": "Dehydration", "description": "Slice thin and sun-dry. Store in airtight jars.", "extended_life": "1 year"}
        ]
    },
    "potato": {
        "shelf_life_days": 21, "spoilage_risk": "medium",
        "methods": [
            {"technique": "Cool Dark Storage", "description": "Store in burlap sacks in a cool, dark, dry place away from onions.", "extended_life": "3 months"},
            {"technique": "Sand Storage", "description": "Layer potatoes in dry sand in a wooden box.", "extended_life": "4 months"},
            {"technique": "Evaporative Cooling", "description": "Use clay pot cooler (pot-in-pot) with wet sand between pots.", "extended_life": "2 months"}
        ]
    },
    "carrot": {
        "shelf_life_days": 7, "spoilage_risk": "medium",
        "methods": [
            {"technique": "Sand Storage", "description": "Bury in damp sand in a cool area. Remove green tops first.", "extended_life": "4 months"},
            {"technique": "Evaporative Cooling", "description": "Store in clay pot cooler with damp cloth cover.", "extended_life": "3 weeks"},
            {"technique": "Pickling", "description": "Shred and pickle in vinegar with spices.", "extended_life": "6 months"}
        ]
    },
    "spinach": {
        "shelf_life_days": 2, "spoilage_risk": "very high",
        "methods": [
            {"technique": "Blanching & Drying", "description": "Blanch quickly, then spread on trays and sun-dry.", "extended_life": "6 months"},
            {"technique": "Wet Cloth Wrap", "description": "Wrap in damp cloth and keep in coolest spot.", "extended_life": "3 days"},
            {"technique": "Cooking & Drying", "description": "Cook spinach paste, dry into thin sheets for later use.", "extended_life": "3 months"}
        ]
    },
    "rice": {
        "shelf_life_days": 365, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Airtight Container", "description": "Store in sealed containers with bay leaves to repel insects.", "extended_life": "2 years"},
            {"technique": "Grain Storage Bin", "description": "Use metal or plastic bins with tight lids. Keep dry.", "extended_life": "2 years"}
        ]
    },
    "lentils": {
        "shelf_life_days": 365, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Airtight Glass Jars", "description": "Store in sealed glass jars in a cool, dry place.", "extended_life": "2 years"},
            {"technique": "Neem Leaf Protection", "description": "Add dried neem leaves to storage container to prevent pests.", "extended_life": "1 year"}
        ]
    },
    "chickpeas": {
        "shelf_life_days": 365, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Airtight Storage", "description": "Keep in sealed containers away from moisture.", "extended_life": "2 years"},
            {"technique": "Dry Roasting", "description": "Roast chickpeas for snacking. Store in airtight tins.", "extended_life": "1 month"}
        ]
    },
    "banana": {
        "shelf_life_days": 5, "spoilage_risk": "high",
        "methods": [
            {"technique": "Hanging", "description": "Hang bananas on a hook to prevent bruising and slow ripening.", "extended_life": "1 week"},
            {"technique": "Sun Drying", "description": "Peel and slice, dry in sun to make banana chips.", "extended_life": "3 months"},
            {"technique": "Banana Flour", "description": "Dry green bananas and grind into flour for baking.", "extended_life": "6 months"}
        ]
    },
    "eggs": {
        "shelf_life_days": 14, "spoilage_risk": "medium",
        "methods": [
            {"technique": "Mineral Oil Coating", "description": "Coat eggs with food-grade mineral oil to seal shell pores.", "extended_life": "2 months"},
            {"technique": "Evaporative Cooling", "description": "Use clay pot cooler. Store pointy end down.", "extended_life": "3 weeks"}
        ]
    },
    "bread": {
        "shelf_life_days": 3, "spoilage_risk": "high",
        "methods": [
            {"technique": "Cloth Wrapping", "description": "Wrap in clean linen cloth. Keep in bread box or cool spot.", "extended_life": "5 days"},
            {"technique": "Making Rusks", "description": "Slice and dry leftover bread into rusks or breadcrumbs.", "extended_life": "1 month"}
        ]
    },
    "apple": {
        "shelf_life_days": 14, "spoilage_risk": "medium",
        "methods": [
            {"technique": "Individual Wrapping", "description": "Wrap each apple in newspaper. Store in a cool, dark place.", "extended_life": "2 months"},
            {"technique": "Evaporative Cooling", "description": "Store in clay pot cooler with damp sand.", "extended_life": "1 month"}
        ]
    },
    "garlic": {
        "shelf_life_days": 60, "spoilage_risk": "low",
        "methods": [
            {"technique": "Braiding & Hanging", "description": "Braid garlic stems and hang in a dry, ventilated area.", "extended_life": "6 months"}
        ]
    },
    "bell pepper": {
        "shelf_life_days": 5, "spoilage_risk": "high",
        "methods": [
            {"technique": "Evaporative Cooling", "description": "Store in clay pot cooler.", "extended_life": "2 weeks"},
            {"technique": "Sun Drying", "description": "Cut into strips and sun-dry. Grind into pepper powder.", "extended_life": "1 year"},
            {"technique": "Pickling", "description": "Pickle in vinegar with garlic and herbs.", "extended_life": "6 months"}
        ]
    },
    "corn": {
        "shelf_life_days": 3, "spoilage_risk": "high",
        "methods": [
            {"technique": "Drying on Cob", "description": "Leave corn on cob and dry in sun. Store in mesh bags.", "extended_life": "1 year"},
            {"technique": "Kernel Drying", "description": "Remove kernels from dried cobs. Store in sealed containers.", "extended_life": "2 years"}
        ]
    },
    "flour": {
        "shelf_life_days": 180, "spoilage_risk": "low",
        "methods": [
            {"technique": "Airtight Container", "description": "Store in sealed container with bay leaves.", "extended_life": "1 year"}
        ]
    },
    "sweet potato": {
        "shelf_life_days": 14, "spoilage_risk": "medium",
        "methods": [
            {"technique": "Curing", "description": "Cure in warm humid conditions for 1 week, then store in cool area.", "extended_life": "3 months"},
            {"technique": "Sand Storage", "description": "Layer in dry sand in wooden crates.", "extended_life": "4 months"}
        ]
    },
    "beans": {
        "shelf_life_days": 365, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Airtight Storage", "description": "Store dried beans in sealed containers.", "extended_life": "5 years"},
            {"technique": "Neem Protection", "description": "Add neem leaves to prevent weevil infestation.", "extended_life": "2 years"}
        ]
    },
    "yogurt": {
        "shelf_life_days": 2, "spoilage_risk": "very high",
        "methods": [
            {"technique": "Evaporative Cooling", "description": "Use clay pot cooler with damp cloth cover.", "extended_life": "4 days"},
            {"technique": "Straining (Labneh)", "description": "Strain yogurt into thick cheese. Lasts longer naturally.", "extended_life": "1 week"}
        ]
    },
    "milk": {
        "shelf_life_days": 1, "spoilage_risk": "very high",
        "methods": [
            {"technique": "Boiling Twice Daily", "description": "Boil milk twice daily to extend freshness.", "extended_life": "2 days"},
            {"technique": "Paneer Making", "description": "Convert to paneer (cottage cheese) for longer life.", "extended_life": "3 days"}
        ]
    },
    "pasta": {
        "shelf_life_days": 730, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Airtight Container", "description": "Store in sealed containers in a cool, dry place.", "extended_life": "3 years"}
        ]
    },
    "oats": {
        "shelf_life_days": 365, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Airtight Container", "description": "Store in sealed glass or metal containers.", "extended_life": "2 years"}
        ]
    },
    "oil": {
        "shelf_life_days": 365, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Dark Bottle Storage", "description": "Keep in dark glass bottles away from heat and light.", "extended_life": "2 years"}
        ]
    },
    "spices": {
        "shelf_life_days": 365, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Dark Glass Jars", "description": "Store in dark glass jars away from heat and moisture.", "extended_life": "3 years"},
            {"technique": "Whole Spice Storage", "description": "Keep spices whole. Grind as needed for maximum freshness.", "extended_life": "3 years"}
        ]
    },
    "couscous": {
        "shelf_life_days": 365, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Airtight Container", "description": "Store in sealed containers in a cool, dry place.", "extended_life": "2 years"}
        ]
    },
    "peanut butter": {
        "shelf_life_days": 90, "spoilage_risk": "low",
        "methods": [
            {"technique": "Cool Dark Storage", "description": "Keep sealed in a cool dark place. Stir before use.", "extended_life": "6 months"}
        ]
    },
    "honey": {
        "shelf_life_days": 3650, "spoilage_risk": "very low",
        "methods": [
            {"technique": "Sealed Container", "description": "Keep tightly sealed. Honey never truly expires.", "extended_life": "indefinite"}
        ]
    }
}

INGREDIENT_TO_CROP = {
    "tomato": "Tomato", "tomatoes": "Tomato",
    "onion": "Onion", "onions": "Onion",
    "potato": "Potato", "potatoes": "Potato",
    "carrot": "Carrot", "carrots": "Carrot",
    "spinach": "Spinach",
    "rice": "Rice",
    "lentils": "Lentils", "yellow dal": "Lentils", "dal": "Lentils",
    "chickpeas": "Chickpeas",
    "banana": "Banana", "bananas": "Banana",
    "eggs": "Poultry (Eggs)",
    "bell pepper": "Bell Pepper", "bell peppers": "Bell Pepper",
    "corn": "Corn",
    "beans": "Beans", "black beans": "Beans", "kidney beans": "Beans",
    "sweet potato": "Sweet Potato",
    "garlic": "Garlic",
    "apple": "Apple", "apples": "Apple",
    "peanut butter": "Peanuts",
    "mixed vegetables": "Mixed Vegetables", "vegetables": "Mixed Vegetables",
    "couscous": "Wheat", "flour": "Wheat", "bread": "Wheat", "pasta": "Wheat",
    "oats": "Oats",
    "milk": "Dairy", "yogurt": "Dairy",
    "turmeric": "Turmeric", "spices": "Spices",
    "soy sauce": "Soybeans",
    "oil": "Oilseeds", "lime": "Citrus",
    "honey": "Honey",
}


def get_preservation_info(ingredient_name: str) -> dict:
    key = ingredient_name.lower().strip()
    if key in PRESERVATION_DATABASE:
        return {"ingredient": ingredient_name, **PRESERVATION_DATABASE[key]}
    for db_key, data in PRESERVATION_DATABASE.items():
        if db_key in key or key in db_key:
            return {"ingredient": ingredient_name, **data}
    return {
        "ingredient": ingredient_name,
        "shelf_life_days": 7, "spoilage_risk": "medium",
        "methods": [
            {"technique": "Cool Dry Storage", "description": "Store in a cool, dry, well-ventilated area.", "extended_life": "varies"},
            {"technique": "Evaporative Cooling", "description": "Use a clay pot cooler for extended freshness.", "extended_life": "varies"}
        ]
    }


def map_ingredient_to_crop(ingredient_name: str) -> str:
    key = ingredient_name.lower().strip()
    if key in INGREDIENT_TO_CROP:
        return INGREDIENT_TO_CROP[key]
    for ing_key, crop in INGREDIENT_TO_CROP.items():
        if ing_key in key or key in ing_key:
            return crop
    return ingredient_name.title()
