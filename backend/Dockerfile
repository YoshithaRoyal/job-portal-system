# Stage 1: Build the application
FROM maven:3.9.6-eclipse-temurin-17-alpine AS build
WORKDIR /app
# Copy the pom.xml and source code
COPY pom.xml .
COPY src src
# Package the application
RUN mvn clean package -DskipTests

# Stage 2: Create a minimal production image
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
# Copy the jar file from the build stage
COPY --from=build /app/target/*.jar app.jar
# Expose the application port
EXPOSE 8081
# Run the application
ENTRYPOINT ["java", "-jar", "app.jar"]
