package com.trustscore;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.data.jpa.repository.config.EnableJpaAuditing;

@SpringBootApplication
@EnableJpaAuditing
public class TrustScoreApplication {

	public static void main(String[] args) {
		SpringApplication.run(TrustScoreApplication.class, args);
		System.out.println("\n===========================================");
		System.out.println("🚀 TrustScore AI API is running!");
		System.out.println("📖 Swagger UI: http://localhost:8080/swagger-ui.html");
		System.out.println("📊 API Docs: http://localhost:8080/api-docs");
		System.out.println("===========================================\n");
	}

}
