#!/usr/bin/env python3
"""
HarvestConnect Backend API Testing Suite
Tests all major API endpoints for the AI-driven meal planning system
"""

import requests
import sys
import json
import uuid
from datetime import datetime

class HarvestConnectAPITester:
    def __init__(self, base_url="http://localhost:8000"):
        self.base_url = base_url
        self.household_token = None
        self.farmer_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_household_id = None
        self.test_farmer_id = None

    def log_test(self, test_name, success, message=""):
        """Log test result"""
        self.tests_run += 1
        status = "✅ PASS" if success else "❌ FAIL" 
        print(f"\n{status} | {test_name}")
        if message:
            print(f"     {message}")
        if success:
            self.tests_passed += 1
        return success

    def make_request(self, method, endpoint, data=None, token=None):
        """Make HTTP request with error handling"""
        url = f"{self.base_url}/api/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        if token:
            headers['Authorization'] = f'Bearer {token}'

        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=10)
            
            return response.status_code, response.json() if response.content else {}
        except requests.exceptions.RequestException as e:
            return 500, {"error": str(e)}
        except json.JSONDecodeError:
            return response.status_code, {"error": "Invalid JSON response"}

    # ========== AUTH TESTS ==========
    
    def test_health_check(self):
        """Test API health endpoint"""
        status, data = self.make_request('GET', '')
        success = status == 200 and 'HarvestConnect' in str(data.get('message', ''))
        return self.log_test("Health Check", success, f"Status: {status}")

    def test_register_household(self):
        """Test household user registration"""
        test_email = f"test_household_{datetime.now().strftime('%H%M%S')}@test.com"
        reg_data = {
            "email": test_email,
            "password": "test123",
            "name": "Test Household",
            "role": "household"
        }
        status, data = self.make_request('POST', 'auth/register', reg_data)
        success = status == 200 and 'token' in data
        if success:
            self.household_token = data['token']
            self.test_household_id = data['user']['id']
        return self.log_test("Register Household", success, f"Status: {status}")

    def test_register_farmer(self):
        """Test farmer user registration"""
        test_email = f"test_farmer_{datetime.now().strftime('%H%M%S')}@test.com"
        reg_data = {
            "email": test_email,
            "password": "test123",
            "name": "Test Farmer",
            "role": "farmer"
        }
        status, data = self.make_request('POST', 'auth/register', reg_data)
        success = status == 200 and 'token' in data
        if success:
            self.farmer_token = data['token']
            self.test_farmer_id = data['user']['id']
        return self.log_test("Register Farmer", success, f"Status: {status}")

    def test_login_existing_user(self):
        """Test login with existing test user"""
        login_data = {
            "email": "test@test.com", 
            "password": "test123"
        }
        status, data = self.make_request('POST', 'auth/login', login_data)
        success = status == 200 and 'token' in data
        if success and not self.household_token:
            self.household_token = data['token']
        return self.log_test("Login Existing User", success, f"Status: {status}")

    def test_get_user_profile(self):
        """Test get current user endpoint"""
        if not self.household_token:
            return self.log_test("Get User Profile", False, "No household token available")
        
        status, data = self.make_request('GET', 'auth/me', token=self.household_token)
        success = status == 200 and 'user' in data
        return self.log_test("Get User Profile", success, f"Status: {status}")

    # ========== HOUSEHOLD PROFILE TESTS ==========

    def test_update_household_profile(self):
        """Test household profile update"""
        if not self.household_token:
            return self.log_test("Update Household Profile", False, "No household token")

        profile_data = {
            "family_size": 4,
            "age_groups": ["adults", "children"],
            "allergies": ["Nuts"],
            "dietary_restrictions": ["Vegetarian"],
            "cuisine_preferences": ["Indian", "Mediterranean"],
            "cooking_time": "moderate",
            "weekly_budget": 75.0,
            "pantry_items": ["rice", "lentils", "spices"],
            "has_refrigeration": False,
            "storage_capacity": "moderate"
        }
        
        status, data = self.make_request('PUT', 'household/profile', profile_data, self.household_token)
        success = status == 200 and data.get('message') == 'Profile updated'
        return self.log_test("Update Household Profile", success, f"Status: {status}")

    def test_get_household_profile(self):
        """Test get household profile"""
        if not self.household_token:
            return self.log_test("Get Household Profile", False, "No household token")
        
        status, data = self.make_request('GET', 'household/profile', token=self.household_token)
        success = status == 200
        return self.log_test("Get Household Profile", success, f"Status: {status}")

    # ========== MEAL PLAN TESTS ==========

    def test_generate_meal_plan(self):
        """Test AI meal plan generation"""
        if not self.household_token:
            return self.log_test("Generate Meal Plan", False, "No household token")
        
        print("⏳ Generating meal plan (this may take 10-15 seconds with AI)...")
        status, data = self.make_request('POST', 'meal-plan/generate', token=self.household_token)
        
        success = status == 200 and 'plan' in data and 'days' in data.get('plan', {})
        meal_plan_valid = False
        if success:
            plan = data['plan']
            meal_plan_valid = (
                isinstance(plan.get('days'), list) and 
                len(plan.get('days', [])) == 7 and
                all('breakfast' in day and 'lunch' in day and 'dinner' in day for day in plan['days'])
            )
        
        message = f"Status: {status}"
        if success:
            message += f" | Days: {len(data['plan'].get('days', []))}"
        if not meal_plan_valid and success:
            message += " | Invalid meal plan structure"
            
        return self.log_test("Generate Meal Plan", success and meal_plan_valid, message)

    def test_get_current_meal_plan(self):
        """Test get current meal plan"""
        if not self.household_token:
            return self.log_test("Get Current Meal Plan", False, "No household token")
        
        status, data = self.make_request('GET', 'meal-plan/current', token=self.household_token)
        success = status == 200
        return self.log_test("Get Current Meal Plan", success, f"Status: {status}")

    # ========== GROCERY & PRESERVATION TESTS ==========

    def test_get_grocery_list(self):
        """Test grocery list generation"""
        if not self.household_token:
            return self.log_test("Get Grocery List", False, "No household token")
        
        status, data = self.make_request('GET', 'grocery-list/current', token=self.household_token)
        success = status == 200 and 'grocery_list' in data
        return self.log_test("Get Grocery List", success, f"Status: {status}")

    def test_get_preservation_guide(self):
        """Test preservation guide"""
        if not self.household_token:
            return self.log_test("Get Preservation Guide", False, "No household token")
        
        status, data = self.make_request('GET', 'preservation/current', token=self.household_token)
        success = status == 200 and 'preservation_tips' in data
        return self.log_test("Get Preservation Guide", success, f"Status: {status}")

    # ========== FARMER PROFILE TESTS ==========

    def test_update_farmer_profile(self):
        """Test farmer profile update"""
        if not self.farmer_token:
            return self.log_test("Update Farmer Profile", False, "No farmer token")

        farmer_data = {
            "farm_name": "Test Farm",
            "land_size": 2.5,
            "location": "Test County",
            "current_crops": ["Tomato", "Onion"],
            "soil_type": "loamy",
            "irrigation": "rainfed",
            "season": "spring"
        }
        
        status, data = self.make_request('PUT', 'farmer/profile', farmer_data, self.farmer_token)
        success = status == 200 and data.get('message') == 'Farmer profile updated'
        return self.log_test("Update Farmer Profile", success, f"Status: {status}")

    # ========== DEMAND AGGREGATION TESTS ==========

    def test_get_demand_aggregate(self):
        """Test demand aggregation"""
        token = self.farmer_token or self.household_token
        if not token:
            return self.log_test("Get Demand Aggregate", False, "No token available")
        
        status, data = self.make_request('GET', 'demand/aggregate', token=token)
        success = status == 200 and 'demand' in data
        return self.log_test("Get Demand Aggregate", success, f"Status: {status}")

    def test_get_demand_trends(self):
        """Test demand trends"""
        token = self.farmer_token or self.household_token
        if not token:
            return self.log_test("Get Demand Trends", False, "No token available")
        
        status, data = self.make_request('GET', 'demand/trends', token=token)
        success = status == 200 and 'trends' in data
        return self.log_test("Get Demand Trends", success, f"Status: {status}")

    # ========== FARMER RECOMMENDATION TESTS ==========

    def test_get_farmer_recommendations(self):
        """Test crop recommendations for farmer"""
        if not self.farmer_token:
            return self.log_test("Get Farmer Recommendations", False, "No farmer token")
        
        status, data = self.make_request('GET', 'farmer/recommendations', token=self.farmer_token)
        success = status == 200 and 'recommendations' in data
        return self.log_test("Get Farmer Recommendations", success, f"Status: {status}")

    def test_get_harvest_timing(self):
        """Test harvest timing"""
        if not self.farmer_token:
            return self.log_test("Get Harvest Timing", False, "No farmer token")
        
        status, data = self.make_request('GET', 'farmer/harvest-timing', token=self.farmer_token)
        success = status == 200 and 'timings' in data
        return self.log_test("Get Harvest Timing", success, f"Status: {status}")

    def test_get_post_harvest_tips(self):
        """Test post-harvest tips"""
        token = self.farmer_token or self.household_token
        if not token:
            return self.log_test("Get Post Harvest Tips", False, "No token available")
        
        status, data = self.make_request('GET', 'farmer/post-harvest', token=token)
        success = status == 200 and 'post_harvest_tips' in data
        return self.log_test("Get Post Harvest Tips", success, f"Status: {status}")

    # ========== ERROR HANDLING TESTS ==========

    def test_unauthorized_access(self):
        """Test API access without token"""
        status, data = self.make_request('GET', 'household/profile')
        success = status == 401
        return self.log_test("Unauthorized Access", success, f"Status: {status}")

    def test_invalid_token(self):
        """Test API access with invalid token"""
        status, data = self.make_request('GET', 'auth/me', token="invalid_token")
        success = status == 401
        return self.log_test("Invalid Token", success, f"Status: {status}")

    def run_all_tests(self):
        """Run complete test suite"""
        print("🚀 Starting HarvestConnect API Testing Suite")
        print("=" * 60)
        
        # Health check
        self.test_health_check()
        
        # Authentication tests
        self.test_register_household()
        self.test_register_farmer()
        self.test_login_existing_user()
        self.test_get_user_profile()
        
        # Household workflow tests
        self.test_update_household_profile()
        self.test_get_household_profile()
        self.test_generate_meal_plan()
        self.test_get_current_meal_plan()
        self.test_get_grocery_list()
        self.test_get_preservation_guide()
        
        # Farmer workflow tests
        self.test_update_farmer_profile()
        self.test_get_farmer_recommendations()
        self.test_get_harvest_timing()
        
        # Demand aggregation tests
        self.test_get_demand_aggregate()
        self.test_get_demand_trends()
        self.test_get_post_harvest_tips()
        
        # Security tests
        self.test_unauthorized_access()
        self.test_invalid_token()
        
        # Summary
        print("\n" + "=" * 60)
        print(f"📊 TEST SUMMARY: {self.tests_passed}/{self.tests_run} tests passed")
        success_rate = (self.tests_passed / self.tests_run) * 100 if self.tests_run > 0 else 0
        print(f"📈 SUCCESS RATE: {success_rate:.1f}%")
        
        if success_rate >= 90:
            print("🎉 Excellent! Backend is working well.")
        elif success_rate >= 70:
            print("⚠️  Good, but some issues need attention.")
        else:
            print("🚨 Multiple issues detected. Backend needs fixes.")
        
        return self.tests_passed == self.tests_run

def main():
    tester = HarvestConnectAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())