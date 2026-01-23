package com.trustscore.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserDataDTO {
    private UtilityData utility;
    private UpiData upi;
    private LocationData location;
    private SocialData social;
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UtilityData {
        private Double paymentPunctuality90d;
        private Integer accountLongevityMonths;
        private Double serviceContinuityRatio;
        private Integer avgDelayDays;
    }
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class UpiData {
        private Integer txnVelocity30d;
        private Double incomeExpenseRatio;
        private Double cashFlowVolatility;
        private Integer regularMerchantCount;
    }
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class LocationData {
        private Integer cityRetentionDays;
        private Integer relocationFrequency;
        private Double residenceStabilityScore;
    }
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SocialData {
        private Integer coreContactCount;
        private Double networkChurnRate;
        private Double peerRiskCorrelation;
    }
}
