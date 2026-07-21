import os
import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error, mean_squared_error
import joblib

# ---------------------------------------------------------
# 1. LOAD DATASET
# ---------------------------------------------------------
DATA_FILE = "dairy_final_dataset.csv"

if not os.path.exists(DATA_FILE):
    raise FileNotFoundError(f"Could not find {DATA_FILE} in current directory.")

print("Loading dataset...")
df = pd.read_csv(DATA_FILE)

# ---------------------------------------------------------
# 2. PREPROCESSING & CLEANING
# ---------------------------------------------------------
print("Cleaning data and parsing dates...")
date_cols = ['date', 'production_date', 'expiry_date']
for col in date_cols:
    if col in df.columns:
        df[col] = pd.to_datetime(df[col], dayfirst=True, errors='coerce')

# Calculate shelf life if date columns exist
if 'expiry_date' in df.columns and 'date' in df.columns:
    df['shelf_life_remaining_days'] = (df['expiry_date'] - df['date']).dt.days

# Impute missing numerical values with column medians
num_cols = df.select_dtypes(include=[np.number]).columns
df[num_cols] = df[num_cols].fillna(df[num_cols].median())

# ---------------------------------------------------------
# 3. FEATURE ENGINEERING
# ---------------------------------------------------------
print("Engineering features...")
if 'date' in df.columns:
    df['day_of_week'] = df['date'].dt.dayofweek
    df['month'] = df['date'].dt.month
    df['day'] = df['date'].dt.day

# Determine target column name
target_col = 'target_demand' if 'target_demand' in df.columns else 'units_sold'

if target_col in df.columns:
    df['lag_1'] = df[target_col].shift(1).fillna(df[target_col].median())

# ---------------------------------------------------------
# 4. FEATURE SELECTION & ENCODING
# ---------------------------------------------------------
print("Encoding categorical variables...")
cat_cols = df.select_dtypes(include=['object', 'category']).columns
encoders = {}

for col in cat_cols:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col].astype(str))
    encoders[col] = le

# Save fitted encoders for future deployment
joblib.dump(encoders, 'encoders.joblib')

# Exclude non-predictive metadata & date columns
drop_cols = ['date', 'production_date', 'expiry_date', target_col]
feature_cols = [c for c in df.columns if c not in drop_cols]

X = df[feature_cols]
y = df[target_col]

# ---------------------------------------------------------
# 5. MODEL TRAINING & EVALUATION
# ---------------------------------------------------------
# Time-based split (80% train, 20% test)
split_idx = int(len(df) * 0.8)
X_train, X_test = X.iloc[:split_idx], X.iloc[split_idx:]
y_train, y_test = y.iloc[:split_idx], y.iloc[split_idx:]

print(f"Training model on {len(X_train)} samples...")
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Evaluate model
predictions = model.predict(X_test)
mae = mean_absolute_error(y_test, predictions)
rmse = np.sqrt(mean_squared_error(y_test, predictions))

print("\n--- Model Performance ---")
print(f"MAE:  {mae:.2f}")
print(f"RMSE: {rmse:.2f}")

# Save trained model
joblib.dump(model, 'best_model.joblib')
print("\n✅ Success! Created 'best_model.joblib' and 'encoders.joblib'.")