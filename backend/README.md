# TrustScore AI Backend

Production-ready Spring Boot backend for alternative credit scoring.

## Quick Start

### 1. Configure Database

Your Neon DB is already configured in `.env` file.

### 2. Install Dependencies & Run

```bash
# Windows
mvnw.cmd clean install
mvnw.cmd spring-boot:run

# Mac/Linux
./mvnw clean install
./mvnw spring-boot:run
```

### 3. Access the API

- **API**: http://localhost:8080
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs**: http://localhost:8080/api-docs
- **Health Check**: http://localhost:8080/api/health

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login and get JWT token

### Scoring (Requires Authentication)
- `POST /api/scores/calculate` - Calculate trust score
- `GET /api/scores/history` - Get score history
- `GET /api/scores/latest` - Get latest score

## Testing the API

### 1. Register a User

```bash
curl -X POST http://localhost:8080/api/auth/register ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\",\"fullName\":\"Test User\"}"
```

### 2. Login

```bash
curl -X POST http://localhost:8080/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

Copy the JWT token from the response.

### 3. Calculate Score

```bash
curl -X POST http://localhost:8080/api/scores/calculate ^
  -H "Content-Type: application/json" ^
  -H "Authorization: Bearer YOUR_JWT_TOKEN" ^
  -d "{\"utility\":{\"paymentPunctuality90d\":0.92,\"accountLongevityMonths\":18,\"serviceContinuityRatio\":0.95,\"avgDelayDays\":3},\"upi\":{\"txnVelocity30d\":25,\"incomeExpenseRatio\":1.15,\"cashFlowVolatility\":0.28,\"regularMerchantCount\":8},\"location\":{\"cityRetentionDays\":450,\"relocationFrequency\":0,\"residenceStabilityScore\":0.88},\"social\":{\"coreContactCount\":12,\"networkChurnRate\":0.18,\"peerRiskCorrelation\":0.22}}"
```

## Environment Variables

All environment variables are in `.env` file:
- `DATABASE_URL` - Neon DB JDBC URL
- `DB_USERNAME` - Database username
- `DB_PASSWORD` - Database password
- `JWT_SECRET` - JWT signing secret

## Tech Stack

- **Spring Boot 3.2.1**
- **PostgreSQL** (Neon DB)
- **Spring Security + JWT**
- **Spring Data JPA**
- **Swagger/OpenAPI**
- **Lombok**

## Features

✅ JWT Authentication  
✅ Rule-based Trust Scoring  
✅ Score History Tracking  
✅ API Documentation (Swagger)  
✅ Global Exception Handling  
✅ Input Validation  
✅ CORS Configuration  
✅ Production-ready

## Project Structure

```
src/main/java/com/trustscore/
├── config/          # Security & Swagger config
├── controller/      # REST API endpoints
├── dto/             # Request/Response models
├── entity/          # JPA entities
├── exception/       # Exception handling
├── repository/      # Database repositories
├── scorer/          # Trust score calculator
├── security/        # JWT & auth logic
└── service/         # Business logic
```

## License

MIT License
