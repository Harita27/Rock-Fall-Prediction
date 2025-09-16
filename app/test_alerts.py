import os
from dotenv import load_dotenv
from alerts import test_email_alert

def setup_environment():
    """Setup environment variables for testing"""
    # Try to load from .env file if it exists
    load_dotenv()
    
    # Set default values if not in environment
    if not os.getenv("EMAIL_USERNAME"):
        os.environ["EMAIL_USERNAME"] = "jeyabalan2709@gmail.com"
    if not os.getenv("EMAIL_PASSWORD"):
        os.environ["EMAIL_PASSWORD"] = "etizqcdpytdtcqne"

if __name__ == "__main__":
    print("🚀 Testing email alert system...")
    
    # Setup environment
    setup_environment()
    
    # Run the test
    if test_email_alert():
        print("✨ Test completed successfully!")
    else:
        print("❌ Test failed. Please check the error messages above.")