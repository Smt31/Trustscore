package com.trustscore.repository;

import com.trustscore.entity.Consent;
import com.trustscore.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ConsentRepository extends JpaRepository<Consent, Long> {
    
    List<Consent> findByUser(User user);
    
    Optional<Consent> findByUserAndConsentType(User user, String consentType);
    
    List<Consent> findByUserAndGrantedTrue(User user);
}
