package com.trustscore.repository;

import com.trustscore.entity.TrustScore;
import com.trustscore.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TrustScoreRepository extends JpaRepository<TrustScore, Long> {
    
    List<TrustScore> findByUserOrderByCreatedAtDesc(User user);
    
    Optional<TrustScore> findFirstByUserOrderByCreatedAtDesc(User user);
    
    List<TrustScore> findByUserId(Long userId);
}
