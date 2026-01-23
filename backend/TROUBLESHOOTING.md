# TrustScore AI Backend - Quick Start Guide

## 🔧 Database Connection Fixed!

Your Neon DB connection string had an issue: `channel_binding=require` is not supported by JDBC.

### ✅ Fixed Connection String

The `.env` file has been updated to:
```
DATABASE_URL=jdbc:postgresql://ep-falling-mountain-a1ibfv41-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require
DB_USERNAME=neondb_owner
DB_PASSWORD=npg_HOawuG2kzoR0
```

**Removed**: `&channel_binding=require` (not supported by JDBC PostgreSQL driver)

---

## 🚀 Running the Backend

### Option 1: Using Maven Wrapper (Recommended)

```bash
cd backend

# Windows
mvnw.cmd spring-boot:run

# Mac/Linux
./mvnw spring-boot:run
```

### Option 2: Using IDE

1. Open `backend` folder in IntelliJ IDEA or Eclipse
2. Right-click `TrustScoreApplication.java`
3. Click "Run"

---

## 🔍 Testing the API

Once the backend starts, test these endpoints:

### 1. Health Check
```bash
curl http://localhost:8080/api/health
```

### 2. Swagger UI
Open in browser: http://localhost:8080/swagger-ui.html

### 3. Create Test User
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\",\"fullName\":\"Test User\"}"
```

---

## ⚠️ Common Issues & Solutions

### Issue 1: "java.lang.IllegalArgumentException: channel_binding"
**Solution**: ✅ Already fixed! Removed `channel_binding=require` from URL

### Issue 2: Port 8080 already in use
**Solution**: 
- Kill the process: `netstat -ano | findstr :8080` then `taskkill /PID <PID> /F`
- Or change port in `application.yml`: `server.port: 8081`

### Issue 3: Java version mismatch
**Solution**: 
- Project uses Java 21
- Check version: `java -version`
- Update `pom.xml` if needed: `<java.version>17</java.version>`

### Issue 4: Database connection fails
**Solution**:
- Verify Neon DB is active
- Check credentials in `.env`
- Ensure `sslmode=require` is present

---

## 📊 Expected Startup Output

When successful, you should see:

```
===========================================
🚀 TrustScore AI API is running!
📖 Swagger UI: http://localhost:8080/swagger-ui.html
📊 API Docs: http://localhost:8080/api-docs
===========================================
```

---

## 🐛 Debugging

### Enable detailed logging:

In `application.yml`, change:
```yaml
logging:
  level:
    root: DEBUG
    com.trustscore: DEBUG
    org.springframework.security: DEBUG
```

### Check database connection:

```bash
# Test connection directly
psql "postgresql://neondb_owner:npg_HOawuG2kzoR0@ep-falling-mountain-a1ibfv41-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
```

---

## ✅ Verification Checklist

- [ ] Backend starts without errors
- [ ] Can access http://localhost:8080/api/health
- [ ] Swagger UI loads at http://localhost:8080/swagger-ui.html
- [ ] Can register a new user
- [ ] Can login and receive JWT token
- [ ] Database tables created automatically

---

## 🆘 Still Having Issues?

1. **Check the terminal output** for the actual error message
2. **Verify .env file** exists and has correct credentials
3. **Restart the application** after any configuration changes
4. **Check firewall** isn't blocking port 8080

Let me know the specific error message and I'll help fix it! 🛠️
