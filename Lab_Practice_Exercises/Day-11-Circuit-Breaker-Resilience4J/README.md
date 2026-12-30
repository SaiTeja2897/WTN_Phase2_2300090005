# Day 11 - Circuit Breaker using Resilience4J

**Author:** Basava Sai Teja

## Overview
Demonstrates fault tolerance in `student-service` (Port `8081`) when calling `course-service` (Port `8082`) using **Resilience4J** `@CircuitBreaker` with a fallback method and Spring Boot Actuator monitoring.

## Configuration (`student-service/src/main/resources/application.yml`)
- `slidingWindowSize: 5`
- `failureRateThreshold: 50`
- `waitDurationInOpenState: 10s`
- `permittedNumberOfCallsInHalfOpenState: 2`
- `registerHealthIndicator: true`

## Circuit Breaker States
1. **CLOSED**: Normal state. Requests flow to `course-service`. Resilience4J tracks the last 5 calls (`slidingWindowSize: 5`). If >= 50% fail, the breaker transitions to **OPEN**.
2. **OPEN**: Short-circuits all calls for `10s` (`waitDurationInOpenState`) and immediately invokes `courseFallback(...)` without hitting `course-service`.
3. **HALF_OPEN**: After `10s`, allows `2` trial calls (`permittedNumberOfCallsInHalfOpenState`). If they succeed, transitions back to **CLOSED**; if they fail, returns to **OPEN**.

## How to Test & Verify via Actuator
1. Start `course-service` (`8082`) and `student-service` (`8081`).
2. **Normal Call (CLOSED)**:
   - `GET http://localhost:8081/api/students/1/course/1`
3. **Simulate Failures to Trip Breaker (CLOSED -> OPEN)**:
   - Call `GET http://localhost:8081/api/students/1/course/1?fail=true` 5 times (or stop `course-service`).
   - Observe the fallback JSON response (`"fallback": true`).
4. **Verify State via Actuator**:
   - `GET http://localhost:8081/actuator/health` -> check `circuitBreakers.courseService.details.state` (`OPEN` -> `HALF_OPEN` -> `CLOSED`).
   - `GET http://localhost:8081/actuator/circuitbreakers`
   - `GET http://localhost:8081/actuator/circuitbreakerevents`
