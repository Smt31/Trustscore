# TrustScore AI - Test Inputs "Cheat Sheet"

Use these keywords in the ID fields to force specific types of results.

| Outcome Desired | Utility ID Input (Elec/Water/Telco) | UPI ID Input |
| :--- | :--- | :--- |
| **High Trust (VIP)** | `VIP_User_01` | `vip@bank` |
| **High Risk (Defaulter)** | `RISKY_User_01` | `broke@bank` |
| **Mixed Profile** | `RISKY_Elec` (Missed Elec) + `VIP_Water` (Pays Water) | `user@bank` (Normal) |

**Note**: The model uses a combination of factors, so a "Risky" electricity ID coupled with a "VIP" UPI might result in a Moderate score.
