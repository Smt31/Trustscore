package com.trustscore.scorer;

import com.trustscore.dto.ScoreResponseDTO;
import com.trustscore.dto.UserDataDTO;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

/**
 * TrustScore Calculator - Rule-Based Scoring Engine
 * Calculates credit scores based on behavioral data without ML
 */
@Component
public class TrustScoreCalculator {
    
    private static final double WEIGHT_UTILITY = 0.30;
    private static final double WEIGHT_UPI = 0.30;
    private static final double WEIGHT_LOCATION = 0.20;
    private static final double WEIGHT_SOCIAL = 0.20;
    
    public ScoreResponseDTO calculate(UserDataDTO userData) {
        // Calculate component scores (0-1 scale)
        double utilityScore = scoreUtility(userData.getUtility());
        double upiScore = scoreUpi(userData.getUpi());
        double locationScore = scoreLocation(userData.getLocation());
        double socialScore = scoreSocial(userData.getSocial());
        
        // Weighted combination
        double weightedScore = 
            WEIGHT_UTILITY * utilityScore +
            WEIGHT_UPI * upiScore +
            WEIGHT_LOCATION * locationScore +
            WEIGHT_SOCIAL * socialScore;
        
        // Convert to 0-100 scale
        int trustScore = (int) Math.min(Math.max(weightedScore * 100, 0), 100);
        
        // Build response
        return ScoreResponseDTO.builder()
            .trustScore(trustScore)
            .scoreVersion("v1.0")
            .scoringMethod("rule_based")
            .riskBand(getRiskBand(trustScore))
            .breakdown(ScoreResponseDTO.ScoreBreakdown.builder()
                .utility((int)(utilityScore * 100))
                .upi((int)(upiScore * 100))
                .location((int)(locationScore * 100))
                .social((int)(socialScore * 100))
                .build())
            .recommendedLimitInr(calculateLimit(trustScore, userData))
            .confidenceScore(calculateConfidence(userData))
            .explanation(generateExplanation(utilityScore, upiScore, locationScore, socialScore, userData))
            .build();
    }
    
    private double scoreUtility(UserDataDTO.UtilityData util) {
        if (util == null) return 0.0;
        
        double score = 0.0;
        
        // Punctuality (40%)
        Double punctuality = util.getPaymentPunctuality90d();
        if (punctuality != null) {
            if (punctuality >= 0.9) score += 0.4;
            else if (punctuality >= 0.7) score += 0.25;
            else if (punctuality >= 0.5) score += 0.1;
        }
        
        // Longevity (30%)
        Integer longevity = util.getAccountLongevityMonths();
        if (longevity != null) {
            if (longevity >= 24) score += 0.3;
            else if (longevity >= 12) score += 0.2;
            else if (longevity >= 6) score += 0.1;
        }
        
        // Continuity (20%)
        Double continuity = util.getServiceContinuityRatio();
        if (continuity != null) {
            if (continuity >= 0.95) score += 0.2;
            else if (continuity >= 0.8) score += 0.1;
        }
        
        // Penalty for delays (10%)
        Integer avgDelay = util.getAvgDelayDays();
        if (avgDelay != null) {
            if (avgDelay <= 5) score += 0.1;
            else if (avgDelay > 30) score *= 0.7;
        }
        
        return Math.min(score, 1.0);
    }
    
    private double scoreUpi(UserDataDTO.UpiData upi) {
        if (upi == null) return 0.0;
        
        double score = 0.0;
        
        // Velocity (30%)
        Integer velocity = upi.getTxnVelocity30d();
        if (velocity != null) {
            if (velocity >= 30) score += 0.3;
            else if (velocity >= 20) score += 0.25;
            else if (velocity >= 10) score += 0.2;
            else if (velocity >= 5) score += 0.1;
        }
        
        // Income/Expense ratio (30%)
        Double ratio = upi.getIncomeExpenseRatio();
        if (ratio != null) {
            if (ratio > 1.1) score += 0.3; // Saving money
            else if (ratio > 0.9) score += 0.2; // Balanced
        }
        
        // Low volatility (25%)
        Double volatility = upi.getCashFlowVolatility();
        if (volatility != null) {
            if (volatility < 0.3) score += 0.25;
            else if (volatility < 0.5) score += 0.15;
        }
        
        // Regular merchants (15%)
        Integer merchants = upi.getRegularMerchantCount();
        if (merchants != null) {
            if (merchants >= 10) score += 0.15;
            else if (merchants >= 5) score += 0.1;
        }
        
        return Math.min(score, 1.0);
    }
    
    private double scoreLocation(UserDataDTO.LocationData loc) {
        if (loc == null) return 0.0;
        
        double score = 0.0;
        
        // Retention (50%)
        Integer retention = loc.getCityRetentionDays();
        if (retention != null) {
            if (retention >= 365) score += 0.5;
            else if (retention >= 180) score += 0.3;
            else if (retention >= 90) score += 0.15;
        }
        
        // Low relocations (30%)
        Integer relocations = loc.getRelocationFrequency();
        if (relocations != null) {
            if (relocations == 0) score += 0.3;
            else if (relocations <= 1) score += 0.15;
        }
        
        // Stability (20%)
        Double stability = loc.getResidenceStabilityScore();
        if (stability != null) {
            score += stability * 0.2;
        }
        
        return Math.min(score, 1.0);
    }
    
    private double scoreSocial(UserDataDTO.SocialData social) {
        if (social == null) return 0.0;
        
        double score = 0.0;
        
        // Core contacts (40%)
        Integer contacts = social.getCoreContactCount();
        if (contacts != null) {
            if (contacts >= 15) score += 0.4;
            else if (contacts >= 10) score += 0.3;
            else if (contacts >= 5) score += 0.2;
        }
        
        // Low churn (30%)
        Double churn = social.getNetworkChurnRate();
        if (churn != null) {
            if (churn < 0.15) score += 0.3;
            else if (churn < 0.3) score += 0.2;
        }
        
        // Low peer risk (30%)
        Double peerRisk = social.getPeerRiskCorrelation();
        if (peerRisk != null) {
            if (peerRisk < 0.2) score += 0.3;
            else if (peerRisk < 0.4) score += 0.15;
        }
        
        return Math.min(score, 1.0);
    }
    
    private String getRiskBand(int score) {
        if (score >= 80) return "high_trust";
        if (score >= 60) return "medium_trust";
        if (score >= 40) return "elevated_risk";
        return "high_risk";
    }
    
    private int calculateLimit(int score, UserDataDTO userData) {
        int baseLimit;
        if (score >= 80) baseLimit = 50000;
        else if (score >= 70) baseLimit = 35000;
        else if (score >= 60) baseLimit = 25000;
        else if (score >= 50) baseLimit = 15000;
        else if (score >= 40) baseLimit = 10000;
        else baseLimit = 5000;
        
        // Adjust for UPI velocity
        if (userData.getUpi() != null && userData.getUpi().getTxnVelocity30d() != null) {
            int velocity = userData.getUpi().getTxnVelocity30d();
            if (velocity > 40) {
                baseLimit = (int)(baseLimit * 1.2);
            }
        }
        
        return baseLimit;
    }
    
    private double calculateConfidence(UserDataDTO userData) {
        int dataPoints = 0;
        if (userData.getUtility() != null) dataPoints += 4;
        if (userData.getUpi() != null) dataPoints += 4;
        if (userData.getLocation() != null) dataPoints += 3;
        if (userData.getSocial() != null) dataPoints += 3;
        
        return Math.min(dataPoints / 14.0, 1.0);
    }
    
    private ScoreResponseDTO.Explanation generateExplanation(
        double util, double upi, double loc, double soc, UserDataDTO userData
    ) {
        List<String> topFactors = new ArrayList<>();
        List<String> concerns = new ArrayList<>();
        
        if (util >= 0.7) topFactors.add("Excellent utility payment history");
        else if (util < 0.3) concerns.add("Irregular utility payments");
        
        if (loc >= 0.7) topFactors.add("High location stability");
        else if (loc < 0.3) concerns.add("Frequent relocations");
        
        if (upi >= 0.7) topFactors.add("Strong UPI transaction activity");
        else if (upi < 0.3) concerns.add("Limited transaction history");
        
        if (soc >= 0.6) topFactors.add("Stable social network");
        
        if (concerns.isEmpty()) {
            concerns.add("No significant risk factors");
        }
        
        int avgScore = (int)((util + upi + loc + soc) * 25);
        String summary;
        if (avgScore >= 80) summary = "Excellent credit profile";
        else if (avgScore >= 60) summary = "Good credit profile";
        else if (avgScore >= 40) summary = "Fair credit profile";
        else summary = "High-risk profile";
        
        return ScoreResponseDTO.Explanation.builder()
            .topFactors(topFactors)
            .concerns(concerns)
            .summary(summary)
            .build();
    }
}
