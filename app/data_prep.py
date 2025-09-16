# backend/app/data_prep.py
import os
import joblib
import numpy as np

BASE = os.path.dirname(__file__)
MODEL_DIR = os.path.join(BASE, "models")
SCALER_FILE = os.path.join(MODEL_DIR, "scaler.pkl")
MODEL_FILE = os.path.join(MODEL_DIR, "xgb_model.pkl")

FEATURES = [
    "rainfall_mm",
    "temp_C",
    "slope_angle_deg",
    "terrain_roughness",
    "vibration",
    "displacement"
]

def load_scaler():
    return joblib.load(SCALER_FILE)

def load_model():
    return joblib.load(MODEL_FILE)

def build_feature_vector(payload: dict):
    vec = []
    for f in FEATURES:
        if f not in payload:
            # default fallback
            val = 0.0
        else:
            val = payload.get(f, 0.0)
        vec.append(float(val))
    return np.array([vec])
