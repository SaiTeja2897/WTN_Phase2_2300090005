# Day 10 - Spring Cloud Gateway

**Author:** Basava Sai Teja

## Overview
Implements a centralized **API Gateway** on port `8080` using `spring-cloud-starter-gateway` and Eureka Service Discovery (`lb://SERVICE-NAME`).

## Gateway Routing Table (`api-gateway/src/main/resources/application.yml`)
| Path Predicate | Target URI (Load-Balanced) | Target Service |
|---|---|---|
| `/api/students/**` | `lb://STUDENT-SERVICE` | `student-service` (8081) |
| `/api/courses/**` | `lb://COURSE-SERVICE` | `course-service` (8082) |
| `/api/marks/**` | `lb://MARKS-SERVICE` | `marks-service` (8083) |

## Direct Service Access vs. API Gateway Access

| Aspect | Direct Service Access | API Gateway (`http://localhost:8080`) |
|---|---|---|
| **Client URLs** | Must know every host & port (`8081`, `8082`, `8083`) | Single entry point (`http://localhost:8080`) |
| **Load Balancing** | Client has to pick an instance | Automatic via `lb://` + Eureka |
| **Cross-Cutting Concerns** | Duplicated per service (Auth, CORS, Rate Limiting) | Centralized in Gateway filters |
| **Internal Topology** | Exposed to clients | Hidden behind Gateway |

## Testing Discovery-Based Routing
1. Start `eureka-server` (from Day 09) on port `8761`. *(The local `eureka-server/application.properties` folder is provided as a configuration reference only.)*
2. Start `student-service`, `course-service`, and `marks-service` (from Day 09).
3. Start `api-gateway`:
   ```bash
   cd api-gateway && mvn spring-boot:run
   ```
4. Verify registered routes via Actuator:
   - `GET http://localhost:8080/actuator/gateway/routes`
5. Test routed endpoints through the Gateway:
   - `GET http://localhost:8080/api/students`
   - `GET http://localhost:8080/api/courses`
   - `GET http://localhost:8080/api/marks`
