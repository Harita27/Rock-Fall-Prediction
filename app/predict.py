# backend/app/predict.py
from .data_prep import build_feature_vector, load_model, load_scaler

def predict_from_payload(payload: dict) -> dict:
    """
    Returns dict:
    {
      "risk_score": float,
      "risk_level": str,
      "predicted_label": int,
      "top_reasons": [str,...]   # optional, empty if not available
    }
    """
    vec = build_feature_vector(payload)
    scaler = load_scaler()
    model = load_model()

    vec_scaled = scaler.transform(vec)

    # If classifier exposes predict_proba, use probability for risk_score
    if hasattr(model, "predict_proba"):
        proba = model.predict_proba(vec_scaled)[0]
        # assume class 1 or 2 represent higher risk — pick probability of "positive" class if binary, else take weighted
        if proba.shape[0] == 2:
            score = float(proba[1] * 100.0)
        else:
            # multiclass — compute weighted score: sum(prob_i * i) normalized
            weighted = sum(i * p for i, p in enumerate(proba))
            score = float(weighted / (len(proba)-1) * 100.0) if len(proba) > 1 else float(weighted*100)
    else:
        pred = model.predict(vec_scaled)[0]
        score = float(pred)

    # Map to labels (adjust mapping if your model uses different encoding)
    # Here we assume 0 = Green, 1 = Yellow, 2 = Red
    if hasattr(model, "predict"):
        pred_label = int(model.predict(vec_scaled)[0])
    else:
        pred_label = 0

    if score < 30:
        risk_level = "Green (Safe)"
    elif score < 70:
        risk_level = "Yellow (Caution)"
    else:
        risk_level = "Red (High Risk)"

    # top_reasons: if model supports feature importance (e.g., xgboost)
    top_reasons = []
    try:
        if hasattr(model, "get_booster"):
            # xgboost sklearn API
            booster = model.get_booster()
            fmap = booster.get_score(importance_type="weight")
            # fmap is dict feature->score, e.g., 'f0': 10
            # map f0.. to FEATURES order
            items = []
            for k, v in fmap.items():
                # k like 'f0'
                if k.startswith("f"):
                    idx = int(k[1:])
                    if idx < len(build_feature_vector({}))[1]:
                        fname = build_feature_vector({}).shape  # dummy use to avoid linter; we'll map differently below
            # Simpler: use model.feature_importances_ if present
        if hasattr(model, "feature_importances_"):
            import numpy as _np
            fi = model.feature_importances_
            feat_names = ["rainfall_mm","temp_C","slope_angle_deg","terrain_roughness","vibration","displacement"]
            pairs = sorted(zip(feat_names, fi), key=lambda x: x[1], reverse=True)
            top_reasons = [f"{name} ({round(score,2)})" for name, score in pairs[:3]]
    except Exception:
        top_reasons = []

    return {
        "risk_score": round(score, 2),
        "risk_level": risk_level,
        "predicted_label": pred_label,
        "top_reasons": top_reasons
    }
