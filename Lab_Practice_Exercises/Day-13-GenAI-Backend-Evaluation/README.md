# Day 13 - GenAI Backend Evaluation & Backend Mini Project

**Author:** Basava Sai Teja

## Overview
Combines **GenAI-assisted backend engineering** (Exercises 1–4) with the complete **Student Management Microservices Mini Project** (Exercise 5) integrating all Phase 2 backend technologies.

## Exercises 1–4: GenAI Evaluation
- **Exercise 1 — REST API Test Cases**: [`genai-evaluation/rest-api-test-cases.md`](genai-evaluation/rest-api-test-cases.md)
- **Exercise 2 — Exception & Debugging Guide**: [`genai-evaluation/exception-debugging-guide.md`](genai-evaluation/exception-debugging-guide.md)
- **Exercise 3 — SQL Queries & Verification**: [`genai-evaluation/sql-queries.sql`](genai-evaluation/sql-queries.sql)
- **Exercise 4 — `StudentService` Code Review**: [`genai-evaluation/service-code-review.md`](genai-evaluation/service-code-review.md)

## Exercise 5: Backend Mini Project Stack
| Component | Technology | Port / Location |
|---|---|---|
| **Service Registry** | Netflix Eureka Server (`Day-09`) | `8761` |
| **API Gateway** | Spring Cloud Gateway (`Day-10`) | `8080` |
| **Student Service** | Spring Boot + JPA + Feign + Resilience4J + Kafka Producer | `8081` |
| **Course Service** | Spring Boot + JPA + Eureka Client | `8082` |
| **Marks Service** | Spring Boot + JPA + Feign + Kafka Consumer | `8083` |
| **Event Streaming** | Apache Kafka (`student-events` topic) (`Day-12`) | `9092` |
| **Database** | MySQL (`student_db`, `course_db`, `marks_db`) / H2 | [`database/schema.sql`](database/schema.sql) |
| **API Docs & Testing** | Swagger / OpenAPI, Postman Collection, JUnit 5 & Mockito | [`postman/Student-Management-Microservices.postman_collection.json`](postman/Student-Management-Microservices.postman_collection.json) |
| **Architecture** | End-to-end Mermaid Diagram | [`docs/architecture.md`](docs/architecture.md) |
