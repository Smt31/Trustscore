import pandas as pd
import numpy as np

# Strict Schema Definition
FEATURE_ORDER = [
    # Electricity
    'electricity_punctuality_ratio', 'electricity_missed_count', 'electricity_avg_delay_days',
    # Water
    'water_punctuality_ratio', 'water_missed_count', 'water_avg_delay_days',
    # Gas
    'gas_punctuality_ratio', 'gas_missed_count', 'gas_avg_delay_days',
    # Internet
    'internet_punctuality_ratio', 'internet_missed_count', 'internet_avg_delay_days',
    # UPI
    'upi_transaction_velocity', 'upi_income_expense_ratio', 'upi_cashflow_volatility',
    # Location
    'city_retention_days', 'relocation_frequency'
]

class FeatureExtractor:
    def extract(self, utility_history_list, upi_profile, location_data):
        """
        Aggregates raw simulation data into a flat feature vector.
        One Row = One User.
        """
        features = {}
        
        # 1. Utility Features (Per Type)
        # Expected types: ELECTRICITY, WATER, GAS, INTERNET
        df_all = pd.DataFrame(utility_history_list)
        
        for util_type in ["ELECTRICITY", "WATER", "GAS", "INTERNET"]:
            prefix = util_type.lower()
            
            if not df_all.empty:
                df_type = df_all[df_all['type'] == util_type]
            else:
                df_type = pd.DataFrame() # Empty
                
            if not df_type.empty:
                features[f'{prefix}_punctuality_ratio'] = (df_type['status'] == 'PAID').mean()
                features[f'{prefix}_missed_count'] = (df_type['status'] == 'MISSED').sum()
                features[f'{prefix}_avg_delay_days'] = df_type['delay_days'].mean()
            else:
                features[f'{prefix}_punctuality_ratio'] = 0.0
                features[f'{prefix}_missed_count'] = 0
                features[f'{prefix}_avg_delay_days'] = 0.0

        # 2. UPI Features (Single Set)
        features['upi_transaction_velocity'] = upi_profile.get('txn_velocity_30d', 0)
        
        in_ = upi_profile.get('total_incoming', 0)
        out_ = upi_profile.get('total_outgoing', 0.1)
        features['upi_income_expense_ratio'] = in_ / out_ if out_ > 0 else 0
        
        features['upi_cashflow_volatility'] = upi_profile.get('balance_std_dev', 0)
        
        # 3. Location Features
        features['city_retention_days'] = location_data.get('city_retention_days', 0)
        features['relocation_frequency'] = location_data.get('relocation_frequency', 0)
        
        return features

    def get_feature_names(self):
        return FEATURE_ORDER
