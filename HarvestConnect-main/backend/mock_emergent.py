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
