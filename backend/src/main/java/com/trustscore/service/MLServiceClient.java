package com.trustscore.service;

import com.trustscore.dto.ScoreResponseDTO;
import com.trustscore.dto.UserDataDTO;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.ResponseEntity;
import java.util.Collections;
import java.util.Map;
import java.util.List;
import java.util.ArrayList;

@Service
@RequiredArgsConstructor
public class MLServiceClient {

    private final RestTemplate restTemplate = new RestTemplate();
    private static final String ML_SERVICE_URL = "http://localhost:8000/predict";

    // Request payload matching Python's PredictionRequest
    record PredictionRequest(
        String utility_id_electricity, 
        String utility_id_water, 
        String utility_id_telecom, 
        String upi_id, 
        int city_retention_days, 
        int relocation_frequency
    ) {}

    // Response payload matching Python's response
    record PredictionResponse(int trust_score, double probability_default, Map<String, Object> generated_features, String explanation) {}

    public ScoreResponseDTO getScoreFromML(UserDataDTO userData) {
        try {
            PredictionRequest request = new PredictionRequest(
                userData.getUtilityIdElectricity(),
                userData.getUtilityIdWater(),
                userData.getUtilityIdTelecom(),
                userData.getUpiId(),
                userData.getCityRetentionDays(),
                userData.getRelocationFrequency()
            );

            ResponseEntity<PredictionResponse> responseEntity = restTemplate.postForEntity(
                ML_SERVICE_URL, 
                request, 
                PredictionResponse.class
            );

            if (responseEntity.getBody() == null) {
                throw new RuntimeException("Received null response from ML Service");
            }

            PredictionResponse mlResponse = responseEntity.getBody();

            // Convert ML response to ScoreResponseDTO
            return ScoreResponseDTO.builder()
                .trustScore(mlResponse.trust_score())
                .scoreVersion("v3.0-XGBoost")
                .scoringMethod("python_ml_microservice")
                .riskBand(getRiskBand(mlResponse.trust_score()))
                .recommendedLimitInr(calculateLimit(mlResponse.trust_score()))
                .confidenceScore(1.0)
                .explanation(formatExplanation(mlResponse))
                .build();

        } catch (Exception e) {
            // Fallback or Error handling
            e.printStackTrace();
            throw new RuntimeException("Failed to call ML Service: " + e.getMessage());
        }
    }

    private String getRiskBand(int score) {
        if (score >= 80) return "High Trust";
        if (score >= 60) return "Good Trust";
        if (score >= 40) return "Moderate Risk";
        return "High Risk";
    }

    private int calculateLimit(int score) {
        if (score >= 80) return 50000;
        if (score >= 70) return 35000;
        if (score >= 60) return 25000;
        if (score >= 50) return 15000;
        if (score >= 40) return 10000;
        return 0;
    }

    private ScoreResponseDTO.Explanation formatExplanation(PredictionResponse response) {
        List<String> topFactors = new ArrayList<>();
        List<String> concerns = new ArrayList<>();

        // Logic to extract readable reasons from the features
        // This is a simplified mapper
        Map<String, Object> feats = response.generated_features();
        
        // Punctuality
        double punctuality = (Double) feats.getOrDefault("util_punctuality", 0.0);
        if (punctuality > 0.9) topFactors.add("Consistent bill payer");
        else if (punctuality < 0.5) concerns.add("Irregular bill payments");
        
        // Missed
        double missed = ((Number) feats.getOrDefault("util_missed_count", 0)).doubleValue();
        if (missed > 2) concerns.add("Multiple missed utility payments");
        
        // UPI Ratio
        double ratio = (Double) feats.getOrDefault("upi_income_ratio", 0.0);
        if (ratio > 1.1) topFactors.add("Positive cash flow");
        
        // Relocation
        int reloc = ((Number) feats.getOrDefault("loc_relocation_freq", 0)).intValue();
        if (reloc > 2) concerns.add("Frequent relocation risk");

        if (topFactors.isEmpty()) topFactors.add("Standard profile");
        if (concerns.isEmpty()) concerns.add("No critical alerts");

        return ScoreResponseDTO.Explanation.builder()
            .topFactors(topFactors)
            .concerns(concerns)
            .summary("AI-Driven Risk Assessment powered by XGBoost")
            .build();
    }
}
