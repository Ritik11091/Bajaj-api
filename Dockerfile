# Stage 1: Build the application using Maven
FROM maven:3.8.5-openjdk-17 AS builder
WORKDIR /app
COPY pom.xml .
# Pre-cache Maven dependencies
RUN mvn dependency:go-offline

COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Runtime image using eclipse-temurin
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/bfhl-api-0.0.1-SNAPSHOT.jar app.jar

# Read environment PORT variable set by Railway/Render
ENV PORT=8080
EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
