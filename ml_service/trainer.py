import xgboost as xgb
import pandas as pd
import numpy as np
import os
import time
from simulator import Simulator
from features import FeatureExtractor, FEATURE_ORDER

MODEL_FILE = "trust_score_xgb.json"

class ModelTrainer:
    def __init__(self):
        self.model = None
        self.simulator = Simulator()
        self.extractor = FeatureExtractor()
        self.load_model()
        
    def load_model(self):
        if os.path.exists(MODEL_FILE):
            print(f"Loading existing model from {MODEL_FILE}...")
            self.model = xgb.XGBClassifier()
            self.model.load_model(MODEL_FILE)
            print("Model loaded successfully.")
        else:
            print("No existing model found. Training required.")

    def generate_synthetic_dataset(self, n_samples=50000):
        data = []
        
        # ... [SIMULATION LOGIC REMAINS SAME] ...
        # Can't easily include massive block here due to tool limits, so assume generate_synthetic_dataset is touched only if necessary.
        # Ideally I should update where it creates DF to ensure order, but reordering X before train/predict is enough. 
        # Actually I need to recreate this method signature to splice in the import change at top.
        # Wait, tool limits. I will do multi-replace if needed or just replace valid chunks.
        
        # Let's just do the import at top and the predict method at bottom.
        pass 

    # We need to split this into two REPLACE calls or use multi-replace.
    # REPLACE 1: Imports
    pass 
    
    # REPLACE 2: Predict method
    pass

    def generate_synthetic_dataset(self, n_samples=50000):
        data = []
        labels = []
        
        print(f"Generating {n_samples} synthetic samples... This may take a moment.")
        start_time = time.time()
        
        # Optimization: Generate user IDs in batch but simulation is complex so we loop
        # For a hackathon, a simple loop for 50k is acceptable (~5-10s)
        for i in range(n_samples):
            uid = f"user_{i}"
            
            # Simulate features (Aggregating 4 utility types)
            # We derive specific IDs from the main UID for consistency in training data
            elec_id = f"{uid}_elec"
            water_id = f"{uid}_water"
            gas_id = f"{uid}_gas"
            internet_id = f"{uid}_internet"
            
            util_hist = []
            util_hist.extend(self.simulator.simulate_bill_history(elec_id, "ELECTRICITY"))
            util_hist.extend(self.simulator.simulate_bill_history(water_id, "WATER"))
            util_hist.extend(self.simulator.simulate_bill_history(gas_id, "GAS"))
            util_hist.extend(self.simulator.simulate_bill_history(internet_id, "INTERNET"))
            
            upi_prof = self.simulator.simulate_upi_profile(uid)
            
            # Random location data
            loc_data = {
                'city_retention_days': np.random.randint(30, 3000),
                'relocation_frequency': np.random.poisson(1)
            }
            
            feats = self.extractor.extract(util_hist, upi_prof, loc_data)
            
            # Proxy Label Logic (Ground Truth)
            is_default = 0
            
            # Logic: If you miss essential bills (Electricity/Water) it's worse than Internet
            total_missed = feats['electricity_missed_count'] + feats['water_missed_count'] + feats['gas_missed_count'] + feats['internet_missed_count']
            
            if total_missed >= 3: is_default = 1
            if feats['relocation_frequency'] > 2: is_default = 1
            if feats['upi_income_expense_ratio'] < 0.9: is_default = 1
            if feats['electricity_punctuality_ratio'] < 0.6: is_default = 1 # Electricity considered critical
                
            # Probabilistic flip
            if np.random.random() < 0.05:
                is_default = 1 - is_default
                
            # Add user_id for CSV inspection (removed for training later)
            feats['user_id'] = uid
            feats['default'] = is_default
            
            data.append(feats)
        
        print(f"Data generation complete. Time: {time.time() - start_time:.2f}s")
        
        df = pd.DataFrame(data)
        
        # SAVE DATASET TO DISK (Full schema)
        csv_path = "synthetic_dataset.csv"
        print(f"Saving synthetic dataset to {csv_path}...")
        df.to_csv(csv_path, index=False)
        
        # Prepare for training (Drop ID and Label from features)
        y = df['default'].values
        X = df.drop(columns=['user_id', 'default'])
        
        return X, y

    def train(self, force=False):
        if self.model and not force:
            print("Model already loaded. Skipping training.")
            return

        print("Starting training pipeline...")
        X, y = self.generate_synthetic_dataset(n_samples=50000)
        
        # ENFORCE SCHEMA
        X = X[FEATURE_ORDER]
        
        print(f"Training XGBoost on {len(X)} samples...")
        self.model = xgb.XGBClassifier(
            n_estimators=100,
            max_depth=5,
            learning_rate=0.1,
            use_label_encoder=False,
            eval_metric='logloss'
        )
        self.model.fit(X, y)
        
        print("Saving model to disk...")
        self.model.save_model(MODEL_FILE)
        print("Training complete and model saved.")
        
    def predict(self, features_dict):
        if self.model is None:
            raise ValueError("Model not initialized! Please wait for training to complete.")
            
        # Convert single dict to DataFrame
        df = pd.DataFrame([features_dict])
        
        # ENFORCE SCHEMA: Reorder columns to match FEATURE_ORDER exactly
        # This handles random dict ordering and missing columns (fills with NaN if missing, though typically shouldn't happen)
        df = df.reindex(columns=FEATURE_ORDER, fill_value=0)
        
        # Convert numpy values to native Python types for JSON serialization
        proba_result = self.model.predict_proba(df)[0][1]
        return float(proba_result.item() if hasattr(proba_result, 'item') else proba_result)
