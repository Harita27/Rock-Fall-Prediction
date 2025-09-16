"""
Train XGBoost model on rockfall_synthetic_with_date.csv and save:
 - backend/app/models/xgb_model.pkl
 - backend/app/models/scaler.pkl
 - backend/app/models/feature_columns.json
"""

import os
import json
import joblib
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
import xgboost as xgb

BASE = os.path.dirname(os.path.dirname(__file__))
DATA_PATH = os.path.join(BASE, "dataset", "rockfall_synthetic_with_date.csv")
MODEL_DIR = os.path.join(BASE, "app", "models")
os.makedirs(MODEL_DIR, exist_ok=True)

def load_data(path):
    df = pd.read_csv(path, parse_dates=["date"])
    # Ensure expected columns exist
    return df

def engineer_features(df):
    # Sort by site and date so rolling windows make sense
    df = df.sort_values(["site_id", "date"]).reset_index(drop=True)
    # 7-day rainfall sum per site (rolling window)
    df["rainfall_7d_sum"] = df.groupby("site_id")["rainfall_mm"].transform(lambda x: x.rolling(7, min_periods=1).sum())
    # short-term displacement change (difference with previous day)
    df["displacement_trend"] = df.groupby("site_id")["displacement"].transform(lambda x: x.diff().fillna(0))
    # month/day features
    df["month"] = df["date"].dt.month
    df["dayofyear"] = df["date"].dt.dayofyear
    return df

def main():
    print("Loading dataset...")
    df = load_data(DATA_PATH)
    df = engineer_features(df)

    feature_columns = [
        "rainfall_mm","temp_C","slope_angle_deg","terrain_roughness",
        "vibration","displacement","pore_pressure",
        "crack_intensity","texture_score",
        "rainfall_7d_sum","displacement_trend","month","dayofyear"
    ]
    target = "label"
    # Filter rows where label present
    df = df.dropna(subset=feature_columns + [target])

    X = df[feature_columns]
    y = df[target].astype(int)

    # Time-based split: keep last 20% by date as test to avoid leakage
    df = df.sort_values("date")
    cutoff_index = int(len(df) * 0.8)
    train_df = df.iloc[:cutoff_index]
    test_df = df.iloc[cutoff_index:]

    X_train = train_df[feature_columns]
    y_train = train_df[target].astype(int)
    X_test = test_df[feature_columns]
    y_test = test_df[target].astype(int)

    print(f"Training rows: {len(X_train)}, Validation rows: {len(X_test)}")

    # Scale numeric features
    scaler = StandardScaler()
    X_train_s = scaler.fit_transform(X_train)
    X_test_s = scaler.transform(X_test)

    # Train XGBoost with early stopping
    model = xgb.XGBClassifier(
        n_estimators=500,
        max_depth=6,
        learning_rate=0.05,
        subsample=0.8,
        colsample_bytree=0.8,
        random_state=42,
        use_label_encoder=False,
        eval_metric="logloss",
        n_jobs=-1
    )

    eval_set = [(X_test_s, y_test)]
    print("Starting model training...")
    model.fit(X_train_s, y_train, early_stopping_rounds=30, eval_set=eval_set, verbose=False)
    print("Training complete.")

    # Save artifacts
    model_path = os.path.join(MODEL_DIR, "xgb_model.pkl")
    scaler_path = os.path.join(MODEL_DIR, "scaler.pkl")
    feature_path = os.path.join(MODEL_DIR, "feature_columns.json")

    joblib.dump(model, model_path)
    joblib.dump(scaler, scaler_path)
    with open(feature_path, "w") as f:
        json.dump(feature_columns, f, indent=2)

    print("Saved model ->", model_path)
    print("Saved scaler ->", scaler_path)
    print("Saved feature column list ->", feature_path)

if __name__ == "__main__":
    main()
