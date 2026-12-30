# Day 04 - Exception Handling and REST API Validation

**Author:** Basava Sai Teja  
**Base Package:** `com.example.studentmanagement`  
**Spring Boot Version:** 3.4.2 (Java 17)

---

## Exercises Covered

1. **Exercise 1 — Custom Exceptions**
   - `StudentNotFoundException` (`404 Not Found`)
   - `DuplicateStudentException` (`409 Conflict`)
   - `InvalidMarksException` (`400 Bad Request`)
2. **Exercise 2 — Global Exception Handling**
   - `@RestControllerAdvice` in `GlobalExceptionHandler` with `@ExceptionHandler` methods returning a structured `ErrorResponse` (`timestamp`, `status`, `error`, `message`, `path`, `validationErrors`).
3. **Exercise 3 — REST API Validation**
   - `@Valid` on `@RequestBody` in `StudentController`.
   - Jakarta Validation annotations on `Student`: `@NotBlank`, `@Email`, `@NotNull`, `@Min(0)`, `@Max(100)`.
   - Business-rule checks in `StudentService` throwing `InvalidMarksException`, `DuplicateStudentException`, and `StudentNotFoundException`.

---

## Project Structure

```text
Day-04-Exception-Handling/
├── pom.xml
├── README.md
├── screenshots/
│   └── .gitkeep
└── src/
    ├── main/
    │   ├── java/com/example/studentmanagement/
    │   │   ├── Day04ExceptionHandlingApplication.java
    │   │   ├── controller/StudentController.java
    │   │   ├── entity/Student.java
    │   │   ├── exception/
    │   │   │   ├── DuplicateStudentException.java
    │   │   │   ├── ErrorResponse.java
    │   │   │   ├── GlobalExceptionHandler.java
    │   │   │   ├── InvalidMarksException.java
    │   │   │   └── StudentNotFoundException.java
    │   │   ├── repository/StudentRepository.java
    │   │   └── service/StudentService.java
    │   └── resources/application.properties
    └── test/java/com/example/studentmanagement/
        └── StudentValidationAndExceptionTest.java
```

---

## Sample Error Response

```json
{
  "timestamp": "2026-12-28T13:05:00",
  "status": 400,
  "error": "Validation Failed",
  "message": "One or more fields have invalid values",
  "path": "/api/students",
  "validationErrors": {
    "studentName": "Student name must not be blank",
    "email": "Email must be a valid email address",
    "marks": "Marks must not exceed 100"
  }
}
```

---

## How to Run & Verify

```bash
mvn test
mvn spring-boot:run
```
