# backend/app/config.py
import os

# SMTP configuration — set these as environment variables for security.
SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", 587))
SMTP_USER = os.getenv("SMTP_USER", "jeyabalan2709@gmail.com")         # Set your actual Gmail address
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD", "")                        # Set via environment variable
FROM_NAME = os.getenv("FROM_NAME", "Rockfall Alert System")
FROM_EMAIL = os.getenv("FROM_EMAIL", SMTP_USER)
