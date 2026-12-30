# Day 08 - Convert Monolith into Microservices

**Author:** Basava Sai Teja

## Overview
Decomposes the Day 07 Monolithic Student Management System into **3 independent Spring Boot microservices**, each with its own Maven project, port, and isolated database schema:

| Service | Port | Database Schema | Base Endpoint |
|---|---|---|---|
| `student-service` | `8081` | `student_db` | `/api/students` |
| `course-service` | `8082` | `course_db` | `/api/courses` |
| `marks-service` | `8083` | `marks_db` | `/api/marks` |

## Key Architectural Changes
- Replaced JPA `@ManyToOne` entity relationships across domain boundaries with **scalar IDs** (`courseId`, `studentId`).
- Each service can be built, tested, deployed, and scaled independently.

## Running All 3 Services
Open 3 separate terminals:
```bash
cd student-service && mvn spring-boot:run
cd course-service && mvn spring-boot:run
cd marks-service && mvn spring-boot:run
```
See each service's `README.md` for Postman test payloads.
