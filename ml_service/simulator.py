import numpy as np
import pandas as pd
import hashlib
from datetime import datetime, timedelta

class Simulator:
    def __init__(self):
        pass

    def _get_seed(self, identifier: str) -> int:
        """Deterministcally generate a seed from a string ID."""
        hash_digest = hashlib.sha256(identifier.encode()).hexdigest()
        # Take first 8 chars and convert to int
        return int(hash_digest[:8], 16)

    def simulate_bill_history(self, identifier: str, bill_type: str):
        """
        Simulates 12 months of bill payments for a specific utility type.
        """
        seed = self._get_seed(identifier + bill_type)
        np.random.seed(seed)
        
        # User reliability for this specific bill type
        # MAGIC KEYWORDS for Testing/Demo:
        if "risky" in identifier.lower() or "defaulter" in identifier.lower():
            reliability_score = 0.99 # Very Unreliable
        elif "vip" in identifier.lower() or "prime" in identifier.lower():
            reliability_score = 0.01 # Very Reliable
        elif "average" in identifier.lower() or "moderate" in identifier.lower():
            reliability_score = 0.4 # Moderate (Some late payments, occasional miss)
        else:
            reliability_score = np.random.beta(2, 5) 
        
        history = []
        base_date = datetime.now()
        
        avg_amt_map = {
            "ELECTRICITY": 1500,
            "WATER": 500,
            "GAS": 800,
            "INTERNET": 999,
            "TELECOM": 600
        }
        base_amt = avg_amt_map.get(bill_type, 1000)
        
        for i in range(12):
            bill_date = base_date - timedelta(days=30*i)
            amount = int(np.random.normal(base_amt, base_amt*0.2))
            amount = max(100, amount)
            
            # Decide outcome
            rand_val = np.random.random()
            
            if rand_val > (1 - reliability_score * 0.5): 
                if np.random.random() > 0.6:
                    status = "MISSED"
                    delay = 30 + int(np.random.exponential(10))
                else:
                    status = "LATE"
                    delay = int(np.random.poisson(5)) + 1
            else:
                status = "PAID"
                delay = 0
                
            history.append({
                "type": bill_type,
                "month_idx": i,
                "amount": amount,
                "status": status,
                "delay_days": delay
            })
            
        return history

    def simulate_upi_profile(self, upi_id: str):
        """
        Simulates 30 days of UPI transactions.
        Returns a summary dict (not raw transactions to keep it simple).
        """
        seed = self._get_seed(upi_id)
        np.random.seed(seed)
        
        # Persona factors
        # MAGIC KEYWORDS for UPI:
        if "broke" in upi_id.lower() or "risky" in upi_id.lower():
            volatility_factor = 0.9
            wealth_factor = 0.2
        elif "whale" in upi_id.lower() or "vip" in upi_id.lower():
            volatility_factor = 0.1
            wealth_factor = 5.0
        elif "average" in upi_id.lower() or "moderate" in upi_id.lower():
            volatility_factor = 0.4
            wealth_factor = 1.0 # Standard income
        else:
            volatility_factor = np.random.beta(2, 5) # Low usually means stable
            wealth_factor = np.random.lognormal(0, 0.5) # Multiplier for amounts
        
        # Daily behavior
        n_days = 30
        daily_txns = np.random.poisson(3, n_days) # Avg 3 txns/day
        
        total_in = 0
        total_out = 0
        daily_balances = []
        
        current_balance = 5000 # Starting dummy balance
        
        for day in range(n_days):
            n_txn = daily_txns[day]
            day_in = 0
            day_out = 0
            
            # Income spikes (Salary etc)
            if np.random.random() < 0.05: # 5% chance of big income
                income = np.random.normal(30000, 5000) * wealth_factor
                day_in += income
            
            # Daily expenses
            for _ in range(n_txn):
                amt = np.random.exponential(500) * wealth_factor
                day_out += amt
            
            total_in += day_in
            total_out += day_out
            current_balance += (day_in - day_out)
            daily_balances.append(current_balance)
            
        # Calc volatility (std dev of daily net flow could be better, but let's use balance std dev)
        balance_std = np.std(daily_balances) if daily_balances else 0
        
        return {
            "txn_velocity_30d": int(np.sum(daily_txns)),
            "total_incoming": total_in,
            "total_outgoing": total_out,
            "balance_std_dev": balance_std,
            "avg_balance": np.mean(daily_balances) if daily_balances else 0
        }
