# AI Rockfall Prediction System

A comprehensive AI-powered system for predicting rockfall risks using machine learning models with real-time monitoring and alert capabilities.

## 🚀 Features

- **AI-Powered Predictions**: Advanced machine learning models for rockfall risk assessment
- **Real-time Monitoring**: Live data processing and risk evaluation
- **Email Alerts**: Automated notifications for high-risk situations
- **Interactive Dashboard**: Visual analytics and historical data
- **Multi-level Risk Assessment**: Green (Safe), Yellow (Caution), Red (High Risk)
- **User Authentication**: Secure login system with role-based access

## 🏗️ Project Structure

```
SIH-2025/
├── backend/                 # FastAPI backend server
│   ├── app/
│   │   ├── main.py         # Main API endpoints
│   │   ├── predict.py      # ML prediction logic
│   │   ├── alerts.py       # Email alert system
│   │   └── config.py       # Configuration settings
│   ├── train/              # ML model training scripts
│   └── requirements.txt    # Python dependencies
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── contexts/       # React contexts (Auth, Theme)
│   │   ├── pages/          # Application pages
│   │   └── api.js          # API communication
│   └── package.json        # Node.js dependencies
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Python 3.9+
- Node.js 16+
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   ```bash
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Set environment variables:**
   ```bash
   # For email functionality (optional)
   set SMTP_PASSWORD=your_gmail_app_password
   set SMTP_USER=your_email@gmail.com
   ```

6. **Start the backend server:**
   ```bash
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000

## 📧 Email Configuration

To enable email alerts for high-risk predictions:

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password:**
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. **Set environment variables:**
   ```bash
   set SMTP_PASSWORD=your_16_character_app_password
   set SMTP_USER=your_email@gmail.com
   ```

## 🔧 API Endpoints

- `GET /` - Health check
- `GET /health` - System status
- `POST /predict` - Submit prediction request
- `GET /stats` - Get system statistics
- `GET /sample_cases` - Get sample test cases

## 🎯 Usage

1. **Access the Dashboard** at http://localhost:3000
2. **Navigate to Predict** to input sensor data
3. **View Results** with risk level and recommendations
4. **Check Graph Stats** for historical analysis
5. **Receive Email Alerts** for high-risk situations

## 🔒 Security Notes

- Never commit sensitive information (passwords, API keys) to version control
- Use environment variables for configuration
- The Gmail App Password should be set via environment variables only

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is developed for SIH 2025 competition.

## 🆘 Troubleshooting

### Common Issues:

1. **Email not sending**: Ensure Gmail App Password is correctly set
2. **Backend connection failed**: Check if backend server is running on port 8000
3. **Frontend build errors**: Clear node_modules and reinstall dependencies
4. **Import errors**: Ensure all dependencies are installed in virtual environment

### Support:
For technical support, please check the troubleshooting section or create an issue in the repository.
