package com.trustscore.service;

import com.trustscore.dto.ScoreResponseDTO;
import com.trustscore.dto.UserDataDTO;
import com.trustscore.scorer.TrustScoreCalculator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ScoringService {
    
    private final TrustScoreCalculator scoreCalculator;
    
    public ScoreResponseDTO calculateScore(String userEmail, UserDataDTO userData) {
        // Anonymous calculation only
        ScoreResponseDTO scoreResponse = scoreCalculator.calculate(userData);
        scoreResponse.setScoreId(0L);
        scoreResponse.setCalculatedAt(java.time.LocalDateTime.now());
        return scoreResponse;
    }
}
