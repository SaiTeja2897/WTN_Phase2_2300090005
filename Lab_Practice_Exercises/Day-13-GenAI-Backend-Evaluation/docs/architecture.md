# Backend Mini Project - Microservices Architecture

```mermaid
flowchart TB
    Client["Client / Postman / Swagger UI"] --> GW["API Gateway (8080)"]
    GW -->|"lb://STUDENT-SERVICE"| SS["Student Service (8081)"]
    GW -->|"lb://COURSE-SERVICE"| CS["Course Service (8082)"]
    GW -->|"lb://MARKS-SERVICE"| MS["Marks Service (8083)"]

    SS <-->|"Service Discovery"| EUREKA["Eureka Server (8761)"]
    CS <-->|"Service Discovery"| EUREKA
    MS <-->|"Service Discovery"| EUREKA
    GW <-->|"Service Discovery"| EUREKA

    SS -->|"OpenFeign + Resilience4J CircuitBreaker"| CS
    MS -->|"OpenFeign"| SS
    MS -->|"OpenFeign"| CS

    SS -->|"StudentRegisteredEvent"| KAFKA["Apache Kafka (student-events)"]
    KAFKA -->|"@KafkaListener (marks-group)"| MS

    SS --> DB1[("MySQL: student_db")]
    CS --> DB2[("MySQL: course_db")]
    MS --> DB3[("MySQL: marks_db")]
```
