# Monolithic Architecture & Module Dependencies

## 1. Monolithic Architecture Diagram

```mermaid
flowchart TB
    Client["Client / Postman (HTTP/REST)"]
    subgraph Monolith["Single Deployable JAR (Port 8080)"]
        direction TB
        SC["StudentController"] --> SS["StudentService"] --> SR["StudentRepository"]
        CC["CourseController"] --> CS["CourseService"] --> CR["CourseRepository"]
        MC["MarksController"] --> MS["MarksService"] --> MR["MarksRepository"]
        DC["DepartmentController"] --> DS["DepartmentService"] --> DR["DepartmentRepository"]

        SS -->|Direct Java Call| DS
        SS -->|Direct Java Call| CS
        CS -->|Direct Java Call| DS
        MS -->|Direct Java Call| SS
        MS -->|Direct Java Call| CS
    end
    DB[("Single Shared Database (studentdb)")]
    SR --> DB
    CR --> DB
    MR --> DB
    DR --> DB
    Client --> SC
    Client --> CC
    Client --> MC
    Client --> DC
```

## 2. Inter-Module Dependencies Identified

| Source Module | Depends On | Coupling Type | Reason |
|---|---|---|---|
| `course` | `department` | `@ManyToOne` JPA + `DepartmentService` | Each course belongs to a department. |
| `student` | `department`, `course` | `@ManyToOne` JPA + `DepartmentService`, `CourseService` | Each student is enrolled in a department and course. |
| `marks` | `student`, `course` | `@ManyToOne` JPA + `StudentService`, `CourseService` | Marks are recorded for a specific student and course. |
| `department` | None | Independent | Core reference module. |

## 3. Why Break This Monolith into Microservices?
1. **Tight Database Coupling**: All 4 modules share `studentdb` with foreign keys across module boundaries.
2. **Single Point of Failure**: A bug or memory leak in `marks` brings down `student` and `course`.
3. **Coarse-Grained Scaling**: Cannot scale `marks` (high traffic during exam results) independently of `department`.
4. **Deployment Bottleneck**: Any small change in `course` requires rebuilding and redeploying the entire JAR.
