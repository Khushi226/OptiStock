from flask import Flask, request, jsonify
import joblib
import pandas as pd
import numpy as np
import os

app = Flask(__name__)

# Load model and encoders once when the server starts
MODEL_PATH = "best_model.joblib"
ENCODERS_PATH = "encoders.joblib"

if not os.path.exists(MODEL_PATH) or not os.path.exists(ENCODERS_PATH):
    raise FileNotFoundError("Model or encoder file missing! Run run_pipeline.py first.")

model = joblib.load(MODEL_PATH)
encoders = joblib.load(ENCODERS_PATH)

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json  # JSON body containing inputs
        
        # Convert incoming JSON into a DataFrame
        input_df = pd.DataFrame([data])

        # Apply saved categorical encoders
        for col, le in encoders.items():
            if col in input_df.columns:
                # Handle unknown values safely
                input_df[col] = input_df[col].astype(str).map(
                    lambda s: le.transform([s])[0] if s in le.classes_ else 0
                )

        # Align columns to match the trained model's feature set
        expected_features = model.feature_names_in_
        for feat in expected_features:
            if feat not in input_df.columns:
                input_df[feat] = 0  # Fill missing features with default 0

        input_df = input_df[expected_features]

        # Generate prediction
        prediction = model.predict(input_df)[0]

        return jsonify({
            "status": "success",
            "predicted_demand": round(float(prediction), 2)
        })

    except Exception as e:
        return jsonify({"status": "error", "message": str(e)}), 400

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)