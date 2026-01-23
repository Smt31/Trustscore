package com.trustscore.controller;

import com.trustscore.dto.ScoreResponseDTO;
import com.trustscore.dto.UserDataDTO;
import com.trustscore.service.ScoringService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/scores")
@RequiredArgsConstructor
@SecurityRequirement(name = "bearerAuth")
@Tag(name = "Scoring", description = "Trust score calculation and history endpoints")
public class ScoringController {
    
    private final ScoringService scoringService;
    
    @PostMapping("/calculate")
    @Operation(summary = "Calculate trust score", description = "Calculate trust score for current user based on provided data")
    public ResponseEntity<ScoreResponseDTO> calculateScore(
            @RequestBody UserDataDTO userData
    ) {
        Authentication authentication = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        String userEmail = (authentication != null && authentication.isAuthenticated() && !"anonymousUser".equals(authentication.getPrincipal())) 
                ? authentication.getName() 
                : "anonymousUser";
        
        ScoreResponseDTO response = scoringService.calculateScore(userEmail, userData);
        return ResponseEntity.ok(response);
    }
    
}
