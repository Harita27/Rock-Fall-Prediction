import joblib
import json
import numpy as np

# Load the scaler
scaler = joblib.load("app/models/scaler.pkl")

# Number of features scaler expects
n_features = scaler.n_features_in_
print("Scaler expects", n_features, "features.")

# Start with your 13 features
features = [
    "rainfall_mm", "temp_C", "slope_angle_deg", "terrain_roughness",
    "vibration", "displacement", "pore_pressure", "crack_intensity",
    "texture_score", "rainfall_7d_sum", "displacement_trend", "month", "dayofyear"
]

# Try building minimal payload
payload = {f: 0.0 for f in features[:n_features]}  # only take first n_features
print("Testing payload:", payload)

# Scale it
vec = np.array([[payload[f] for f in list(payload.keys())]])
scaled = scaler.transform(vec)
print("Scaled vector shape:", scaled.shape)
