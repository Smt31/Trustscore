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
    private String utilityIdElectricity;
    private String utilityIdWater;
    private String utilityIdTelecom;
    private String upiId;
    private Integer cityRetentionDays;
    private Integer relocationFrequency;
    
    // Legacy fields removed as we now simulate data from IDs
    // UtilityData, UpiData, etc. are no longer needed as inputs
}
