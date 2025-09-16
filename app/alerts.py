# backend/app/alerts.py
from pydantic import BaseModel
from typing import List, Tuple
import smtplib
from email.message import EmailMessage
from .config import SMTP_SERVER, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, FROM_NAME, FROM_EMAIL

class AlertRecipient(BaseModel):
    name: str
    email: str

def build_alert_email(recipient_name: str, recipient_email: str, location: str, risk_level: str, risk_score: float, timestamp: str):
    subject = f"Rockfall Alert — {risk_level}"
    body = f"""Hello {recipient_name},

This is an automated Rockfall Risk Alert.

Location: {location}
Risk Level: {risk_level}
Risk Score: {risk_score}
Time: {timestamp}

Please take necessary precautions.

Regards,
{FROM_NAME}
"""
    msg = EmailMessage()
    msg["Subject"] = subject
    msg["From"] = f"{FROM_NAME} <{FROM_EMAIL}>"
    msg["To"] = recipient_email
    msg.set_content(body)
    return msg

def send_alerts(recipients: List[AlertRecipient], location: str, risk_level: str, risk_score: float, timestamp: str) -> dict:
    """
    Send emails to recipients. Returns a summary dict with success/fail counts and errors per recipient.
    """
    summary = {"sent": [], "failed": []}
    
    # Check if SMTP is configured
    if not SMTP_USER or not SMTP_PASSWORD or SMTP_PASSWORD == "":
        return {
            "error": "SMTP not configured properly. Please set up Gmail App Password:",
            "instructions": [
                "1. Go to Google Account settings",
                "2. Enable 2-Factor Authentication",
                "3. Generate App Password for 'Mail'",
                "4. Set SMTP_PASSWORD environment variable with the App Password",
                "5. Ensure SMTP_USER is set to your Gmail address"
            ]
        }

    try:
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT, timeout=20)
        server.starttls()
        server.login(SMTP_USER, SMTP_PASSWORD)
    except Exception as e:
        error_msg = str(e)
        if "Username and Password not accepted" in error_msg:
            return {
                "error": "Gmail authentication failed. You need to use an App Password, not your regular Gmail password.",
                "instructions": [
                    "1. Go to https://myaccount.google.com/security",
                    "2. Enable 2-Step Verification if not already enabled",
                    "3. Go to 'App passwords' section",
                    "4. Generate a new app password for 'Mail'",
                    "5. Use this 16-character app password in SMTP_PASSWORD environment variable"
                ]
            }
        return {"error": f"SMTP connection/login failed: {e}"}

    for rec in recipients:
        try:
            msg = build_alert_email(rec.name, rec.email, location, risk_level, risk_score, timestamp)
            server.send_message(msg)
            summary["sent"].append({"name": rec.name, "email": rec.email})
        except Exception as ex:
            summary["failed"].append({"name": rec.name, "email": getattr(rec, "email", None), "error": str(ex)})

    try:
        server.quit()
    except:
        pass

    return summary
