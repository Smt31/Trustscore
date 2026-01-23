package com.trustscore.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.Map;

@Entity
@Table(name = "trust_scores")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@EntityListeners(AuditingEntityListener.class)
public class TrustScore {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @Column(nullable = false)
    private Integer score;  // 0-100
    
    @Column(name = "score_version")
    private String scoreVersion;
    
    @Column(name = "scoring_method")
    private String scoringMethod;
    
    // Component scores
    @Column(name = "utility_score")
    private Integer utilityScore;
    
    @Column(name = "upi_score")
    private Integer upiScore;
    
    @Column(name = "location_score")
    private Integer locationScore;
    
    @Column(name = "social_score")
    private Integer socialScore;
    
    @Column(name = "risk_band")
    private String riskBand;
    
    @Column(name = "recommended_limit_inr")
    private Integer recommendedLimitInr;
    
    @Column(name = "confidence_score")
    private Double confidenceScore;
    
    // JSON fields using PostgreSQL JSONB
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private Map<String, Object> explanation;
    
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb", name = "input_data")
    private Map<String, Object> inputData;
    
    @CreatedDate
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;
}
