"""Small utility functions used by API."""

def risk_level_from_prob(prob):
    """Return human readable risk level given probability in [0,1]"""
    if prob < 0.4:
        return "Green (Safe)"
    elif prob < 0.7:
        return "Yellow (Caution)"
    else:
        return "Red (High Risk)"

def top_features_from_importances(model, feature_names, top_n=3):
    """
    Get human-friendly top contributing features using feature_importances_.
    Returns list of strings like "rainfall_7d_sum (+0.28)".
    """
    import numpy as np
    importances = model.feature_importances_
    idx = np.argsort(importances)[::-1][:top_n]
    results = []
    for i in idx:
        results.append(f"{feature_names[i]} ({importances[i]:.2f})")
    return results
