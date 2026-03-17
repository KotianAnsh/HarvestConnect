class UserMessage:
    def __init__(self, text):
        self.text = text

class LlmChat:
    def __init__(self, api_key, session_id, system_message):
        self.api_key = api_key
        self.session_id = session_id
        self.system_message = system_message
        self.model_name = None

    def with_model(self, provider, model_name):
        self.model_name = model_name
        return self

    async def send_message(self, message):
        return '{"days": [], "total_cost_estimate": 0, "nutrition_summary": "Mock summary", "waste_reduction_tips": []}'
