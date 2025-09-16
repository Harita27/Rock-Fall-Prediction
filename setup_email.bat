@echo off
echo ========================================
echo Gmail App Password Setup Instructions
echo ========================================
echo.
echo To fix the email sending issue, you need to:
echo.
echo 1. Go to https://myaccount.google.com/security
echo 2. Enable 2-Step Verification (if not already enabled)
echo 3. Go to "App passwords" section
echo 4. Generate a new app password for "Mail"
echo 5. Copy the 16-character app password
echo.
echo Then set the environment variable by running:
echo set SMTP_PASSWORD=your_16_character_app_password
echo.
echo Or create a .env file in the backend folder with:
echo SMTP_PASSWORD=your_16_character_app_password
echo SMTP_USER=jeyabalan1304@gmail.com
echo.
echo ========================================
pause
