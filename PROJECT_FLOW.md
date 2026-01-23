# Trust Score - Project Flow & Architecture

## 1. Project Overview
**Trust Score** is an alternative credit scoring engine designed to serve the "New to Credit" (NTC) and unbanked population. Unlike traditional CIBIL scores that rely on loan history, Trust Score uses behavioral data (Utility bills, UPI transactions, Residential stability, etc.) to assess creditworthiness.

This project has been refactored into a **purely stateless public service**. It requires **no login, no database storage**, and provides instant transparency.

---

## 2. Technical Architecture

### **Frontend (Client)**
*   **Tech**: React.js + Vite.
*   **Style**: Modern Dark Theme (Glassmorphism), Custom CSS (`index.css`, `CalculateScorePage.css`).
*   **Key Pages**:
    *   `LandingPage.jsx`: Introduction and entry point.
    *   `CalculateScorePage.jsx`: The core input form.
    *   `ResultsPage.jsx`: Displays the calculated score and risk assessment.
*   **Routing**: Public only (No Auth guards).

### **Backend (Server)**
*   **Tech**: Java Spring Boot.
*   **Design**: Stateless REST API.
*   **Security**: configured to allow **Public Access** (No JWT/Auth required).
*   **Core Component**: `TrustScoreCalculator.java` (Contains the scoring algorithms).

---

## 3. End-to-End User Flow

### **Step 1: The Landing**
*   **User Action**: Visits the home page (`/`).
*   **Experience**: Sees the "Trust Score" branding and value proposition.
*   **Next Step**: Clicks "Check My Score".

### **Step 2: Data Input**
*   **User Action**: Navigates to `/calculate`.
*   **Input Data**: The user provides self-reported data across 4 categories:
    1.  **Utility Bill Data**: Payment punctuality, account longevity (measures responsibility).
    2.  **UPI Transactions**: Transaction volume, income/expense ratio (measures cash flow).
    3.  **Location Stability**: Time in city, frequency of moves (measures stability).
    4.  **Social Network**: Stability of contacts (proxy for risk).
*   **Submission**: User clicks "Calculate TrustScore".

### **Step 3: The Calculation (Backend)**
*   **Request**: Frontend sends a POST request to `/api/scores/calculate` with the JSON payload.
*   **Processing**:
    *   `ScoringController` receives the request.
    *   `TrustScoreCalculator` runs the weighted algorithm.
    *   **No DB Save**: The data is processed in-memory and returned immediately.
*   **Response**: Returns a JSON object with:
    *   `trustScore` (0-100)
    *   `riskBand` (High Trust, Medium, etc.)
    *   `explanation` (Why the score is high/low)
    *   `recommendedLimitInr` (Loan eligibility)

### **Step 4: The Result**
*   **User Action**: Redirected to `/results`.
*   **Display**:
    *   **Score Badge**: Color-coded (Green for Excellent, Red for Needs Improvement).
    *   **Analysis**: "Strengths" (e.g., "Consistent payments") and "Credit Possibility" (e.g., "Eligible for ₹50k").
    *   **Action**: Option to "Recalculate".

---

## 4. The Scoring Logic
The Trust Score (0-100) is a weighted average of four factors:

| Factor | Weight | Key Metrics |
| :--- | :--- | :--- |
| **Utility Bill Data** | **30%** | Payment Punctuality (40%), Account Longevity (30%) |
| **UPI Data** | **30%** | Transaction Velocity (30%), Income/Expense Ratio (30%) |
| **Location** | **20%** | City Retention (50%), Moving Frequency (30%) |
| **Social** | **20%** | Core Contact Stability (40%), Network Churn (30%) |

**Thresholds:**
*   **80 - 100**: Excellent (Green)
*   **60 - 79**: Good (Orange)
*   **40 - 59**: Fair (Yellow)
*   **0 - 39**: Needs Improvement (Red)

---

## 5. Directory Structure (Key Files)

### **Backend** (`e:\Trust_score_project\backend`)
*   `src/main/java/com/trustscore/`
    *   `controller/ScoringController.java`: The API endpoint.
    *   `service/ScoringService.java`: Orchestrates the flow.
    *   `scorer/TrustScoreCalculator.java`: **The Brain** (Math/Logic).
    *   `dto/UserDataDTO.java`: Defines the input structure.
    *   `dto/ScoreResponseDTO.java`: Defines the output structure.
    *   `config/SecurityConfig.java`: Public access configuration.

### **Frontend** (`e:\Trust_score_project\frontend`)
*   `src/`
    *   `pages/CalculateScorePage.jsx`: The Form.
    *   `pages/ResultsPage.jsx`: The Dashboard/Result.
    *   `services/api.js`: Connects to Backend.
    *   `App.jsx`: Main Router.

---

## 6. How to Run
1.  **Backend**: Open terminal in `backend` folder and run `./mvnw spring-boot:run`.
2.  **Frontend**: Open terminal in `frontend` folder and run `npm run dev`.
3.  **Access**: Open browser at `http://localhost:5173`.
