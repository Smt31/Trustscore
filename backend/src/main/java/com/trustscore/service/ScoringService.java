package com.trustscore.service;

import com.trustscore.dto.ScoreResponseDTO;
import com.trustscore.dto.UserDataDTO;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ScoringService {
    
    private final MLServiceClient mlServiceClient;
    
    public ScoreResponseDTO calculateScore(String userEmail, UserDataDTO userData) {
        // Delegate to Python ML Service
        ScoreResponseDTO scoreResponse = mlServiceClient.getScoreFromML(userData);
        scoreResponse.setScoreId(0L); // No database persistence for now
        scoreResponse.setCalculatedAt(java.time.LocalDateTime.now());
        return scoreResponse;
    }
}
