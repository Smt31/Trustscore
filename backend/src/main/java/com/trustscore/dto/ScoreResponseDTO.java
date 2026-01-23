package com.trustscore.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScoreResponseDTO {
    private Long scoreId;
    private Integer trustScore;
    private String scoreVersion;
    private String scoringMethod;
    private String riskBand;
    private ScoreBreakdown breakdown;
    private Integer recommendedLimitInr;
    private Double confidenceScore;
    private Explanation explanation;
    private LocalDateTime calculatedAt;
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ScoreBreakdown {
        private Integer utility;
        private Integer upi;
        private Integer location;
        private Integer social;
    }
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Explanation {
        private List<String> topFactors;
        private List<String> concerns;
        private String summary;
    }
}
