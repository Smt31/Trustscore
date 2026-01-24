import sys
import pandas as pd
import numpy as np
import traceback
from simulator import Simulator
from features import FeatureExtractor
from trainer import ModelTrainer

def test_prediction():
    print("Initializing components...")
    try:
        simulator = Simulator()
        extractor = FeatureExtractor()
        trainer = ModelTrainer()
        
        print("Model loaded/trained status:", trainer.model is not None)
    except Exception as e:
        print("Initialization failed:")
        traceback.print_exc()
        return

    print("Simulating request data...")
    try:
        utility_id_electricity = "test_elec"
        utility_id_water = "test_water"
        utility_id_telecom = "test_telco"
        upi_id = "test_upi"
        
        util_hist = []
        util_hist.extend(simulator.simulate_bill_history(utility_id_electricity, "ELECTRICITY"))
        util_hist.extend(simulator.simulate_bill_history(utility_id_water, "WATER"))
        util_hist.extend(simulator.simulate_bill_history(utility_id_telecom, "INTERNET"))
        
        print(f"Generated {len(util_hist)} utility records.")
        
        upi_prof = simulator.simulate_upi_profile(upi_id)
        print("UPI Profile keys:", upi_prof.keys())
        
        loc_data = {
            'city_retention_days': 365,
            'relocation_frequency': 0
        }
        
        print("Extracting features...")
        feats = extractor.extract(util_hist, upi_prof, loc_data)
        print("Extracted feature keys:", feats.keys())
        
        print("Predicting...")
        prob_default = trainer.predict(feats)
        print(f"Prediction success! Probability: {prob_default}")
        
    except Exception as e:
        print("Runtime Error during prediction:")
        traceback.print_exc()

if __name__ == "__main__":
    test_prediction()
