# Bajaj Finserv Health API Tester & Processing Service

A complete, production-quality Java Spring Boot 3.x backend API and modern glassmorphism frontend dashboard designed for the Bajaj Finserv Health JAVA API round.

---

## Features

1. **REST API Endpoint (`/bfhl`)**:
   - `POST`: Parses input arrays, segregating items into numbers (even/odd), alphabets (converted to uppercase), and special characters. Calculates sum of numbers, and creates a concatenated, reversed, and alternating capitalization string of alphabetic characters.
2. **Glassmorphism Frontend UI**:
   - Dashboard style interface with abstract flowing background blobs, glass panels, live tag formatting, loading spinner animations, and clipboard copying features.
3. **Robust Exception Handling**:
   - Resilient exception safety catching bad JSON formats, null pointers, empty data, and internal server errors, returning unified `{ "is_success": false }` payloads.
4. **CORS Enabled**:
   - Configured cross-origin mapping allowing seamless API testing across different origins.
5. **Deployment Ready**:
   - Packaged with a multi-stage `Dockerfile` and dynamic port configurations (`PORT` environment variable) supporting instant deployments to Render, Railway, or Heroku.

---

## API Specifications

### Route Info
- **URL**: `/bfhl`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`

### Request Payload Format
```json
{
  "data": [
    "a",
    "1",
    "334",
    "4",
    "R",
    "$"
  ]
}
```

### Successful Response Format (HTTP 200)
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john.doe@example.com",
  "roll_number": "ABCD12345",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### Failure Response Format (HTTP 400 or 500)
```json
{
  "is_success": false
}
```

---

## How to Customize User Details
In `com.bajaj.bfhl.service.BfhlServiceImpl`, you will find the following static constants:
```java
private static final String USER_ID = "john_doe_17091999";
private static final String EMAIL = "john.doe@example.com";
private static final String ROLL_NUMBER = "ABCD12345";
```
Simply replace these values with your actual name, email, and college roll number.

---

## How to Run Locally

### Prerequisites
- Java 17 or higher installed
- Maven installed

### Step-by-Step Execution
1. Clone or navigate to the repository directory:
   ```bash
   cd C:\Users\uniqu\.gemini\antigravity\scratch\bajaj-bfhl-api
   ```
2. Build and run tests:
   ```bash
   mvn clean test
   ```
3. Run the application:
   ```bash
   mvn spring-boot:run
   ```
4. Access the API and testing UI:
   - Open a browser and visit: `http://localhost:8080` (or `http://localhost:8080/index.html`)

---

## How to Deploy

### Railway Deployment
1. Log in to [Railway](https://railway.app/).
2. Create a "New Project".
3. Select "Deploy from GitHub repository" and authorize this repository.
4. Railway will auto-detect the `Dockerfile` in the root folder and deploy it.
5. In project settings, generate a domain to access the application publicly.

### Render Deployment
1. Log in to [Render](https://render.com/).
2. Click "New" and select "Web Service".
3. Link your GitHub account and repository.
4. Make sure:
   - **Environment**: `Docker`
   - **Build Command**: Render handles building automatically using the Dockerfile.
5. Deploy. Render will read the Dockerfile, build the project, expose port `8080` matching the `PORT` environment variable, and host it.
