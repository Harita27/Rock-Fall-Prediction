from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import datetime
from app.predict import predict_from_payload
from app.alerts import AlertRecipient, send_alerts

app = FastAPI(title="AI Rockfall Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PredictRequest(BaseModel):
    rainfall_mm: float
    temp_C: float
    slope_angle_deg: float
    terrain_roughness: float
    vibration: float
    displacement: float
    location: Optional[str] = "Site"
    email_recipients: Optional[List[AlertRecipient]] = None  # Updated field name to reflect email-only alerts

@app.get("/")
def read_root():
    return {"message": "API is running!"}

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/predict")
async def predict(req: PredictRequest):
    try:
        # Extract alert-related fields
        email_recipients = req.email_recipients
        if email_recipients is None:
            # Default recipient for alerts
            email_recipients = [AlertRecipient(name="JEYABALAN", email="jeyabalan2709@gmail.com")]
        location = req.location
        
        # Create payload for prediction
        payload = {
            "rainfall_mm": req.rainfall_mm,
            "temp_C": req.temp_C,
            "slope_angle_deg": req.slope_angle_deg,
            "terrain_roughness": req.terrain_roughness,
            "vibration": req.vibration,
            "displacement": req.displacement
        }
        
        # Get prediction result
        result = predict_from_payload(payload)
        
        # Add prediction metadata
        result["location"] = location
        result["timestamp"] = datetime.datetime.now().isoformat()
        
        # Send alerts if risk level is Yellow or Red and there are recipients
        if (result["risk_level"] in ["Yellow (Caution)", "Red (High Risk)"] and 
            email_recipients):
            
            alert_result = send_alerts(
                recipients=email_recipients,
                location=location,
                risk_level=result["risk_level"],
                risk_score=result["risk_score"],
                timestamp=result["timestamp"]
            )
            
            # Add alert results to the response
            result["alert_status"] = alert_result
            
        return result
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error processing prediction: {str(e)}"
        )
