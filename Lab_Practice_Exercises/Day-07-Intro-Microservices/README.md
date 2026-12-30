# Day 07 - Introduction to Microservices

**Author:** Basava Sai Teja

## Overview
This lab demonstrates a **Monolithic Student Management System** built with Spring Boot and analyzes its module dependencies, architecture, and trade-offs compared to a **Microservices Architecture**.

## Exercises Covered
1. **Exercise 1**: Monolithic Spring Boot application with 4 modules (`student`, `course`, `marks`, `department`) in a single codebase and shared database.
2. **Exercise 2**: Dependency analysis between modules (`marks -> student, course`; `student -> department, course`; `course -> department`).
3. **Exercise 3**: Monolithic architecture diagram (see [`docs/architecture.md`](docs/architecture.md)).
4. **Exercise 4**: Comparison between Monolithic and Microservices architectures.

## Project Structure
```
Day-07-Intro-Microservices/
├── docs/architecture.md
├── screenshots/.gitkeep
├── pom.xml
├── README.md
└── src/
    ├── main/java/com/example/studentmanagement/
    │   ├── StudentManagementMonolithApplication.java
    │   ├── GlobalExceptionHandler.java
    │   ├── department/   (Department, Repository, Service, Controller)
    │   ├── course/       (Course, Repository, Service, Controller)
    │   ├── student/      (Student, Repository, Service, Controller)
    │   └── marks/        (Marks, Repository, Service, Controller)
    └── test/java/com/example/studentmanagement/
        └── StudentManagementMonolithApplicationTests.java
```

## Monolithic vs. Microservices Architecture

| Dimension | Monolithic Architecture | Microservices Architecture |
|---|---|---|
| **Deployment** | Single deployable unit (JAR/WAR) | Independent deployable services |
| **Database** | Shared single database (`studentdb`) | Database-per-service (`student_db`, `course_db`, `marks_db`) |
| **Communication** | In-process method calls | Network calls (REST, OpenFeign, Kafka events) |
| **Scaling** | Scale the entire application | Scale individual high-load services independently |
| **Fault Isolation** | One crash affects all modules | Failures isolated (with Circuit Breakers / Fallbacks) |
| **Tech Stack** | Single language/framework | Polyglot per service if needed |
| **Complexity** | Simple initially, harder as it grows | Distributed systems complexity (Discovery, Gateway, Tracing) |

## REST API Endpoints (Port 8080)
- **Departments**: `POST/GET /api/departments`, `GET/PUT/DELETE /api/departments/{id}`
- **Courses**: `POST/GET /api/courses`, `GET/PUT/DELETE /api/courses/{id}`, `GET /api/courses/department/{departmentId}`
- **Students**: `POST/GET /api/students`, `GET/PUT/DELETE /api/students/{id}`, `GET /api/students/department/{departmentId}`
- **Marks**: `POST/GET /api/marks`, `GET/DELETE /api/marks/{id}`, `GET /api/marks/student/{studentId}`

## How to Run & Verify
```bash
mvn test
mvn spring-boot:run
```
(Optional MySQL profile: `mvn spring-boot:run -Dspring-boot.run.profiles=mysql` with `DB_PASSWORD` set.)
