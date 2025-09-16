import os
import datetime
from alerts import send_email_alert

def test_email():
    print("\n=== Testing Email Alert System ===")
    
    # Test parameters
    recipient = "jeyabalan1304@gmail.com"
    subject = "🔔 Test Alert from Rockfall System"
    message = """
    This is a test message from the Rockfall Alert System.
    
    If you receive this message, the email alert system is working correctly.
    
    Test Details:
    - Time: {}
    - System: Rockfall Monitoring
    - Type: Test Alert
    
    Please ignore this test message.
    """.format(datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"))
    
    print(f"\nSending test email to: {recipient}")
    print("Subject:", subject)
    
    try:
        success = send_email_alert(recipient, subject, message)
        if success:
            print("\n✅ Success! Test email sent successfully.")
            print(f"Please check your inbox: {recipient}")
        else:
            print("\n❌ Failed to send test email.")
            print("Check the error messages above.")
    except Exception as e:
        print(f"\n❌ Error occurred: {str(e)}")
        return False
    
    return True

if __name__ == "__main__":
    test_email()