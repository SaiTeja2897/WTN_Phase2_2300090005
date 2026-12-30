# Day 06 - API Documentation using OpenAPI

**Author:** Basava Sai Teja  
**Base Package:** `com.example.studentmanagement`  
**Spring Boot Version:** 3.4.2 (Java 17)  
**Springdoc OpenAPI Version:** 2.8.4

---

## Exercises Covered

1. **Exercise 1 — Springdoc OpenAPI Integration**
   - Added `springdoc-openapi-starter-webmvc-ui` (`2.8.4`) to `pom.xml`.
2. **Exercise 2 & 3 — OpenAPI Annotations**
   - `@OpenAPIDefinition`, `@Info`, `@Contact`, `@License` in `Day06OpenApiDocumentationApplication.java`.
   - `@Tag`, `@Operation`, `@Parameter`, `@ApiResponses`, `@ApiResponse` in `StudentController.java`.
   - `@Schema` metadata on `Student.java` entity fields.
3. **Exercise 4 — Swagger UI & OpenAPI Spec URLs**
   - Swagger UI: `http://localhost:8080/swagger-ui.html`
   - OpenAPI 3 JSON Spec: `http://localhost:8080/v3/api-docs`

---

## Project Structure

```text
Day-06-OpenAPI-Documentation/
├── pom.xml
├── README.md
├── screenshots/
│   └── .gitkeep
└── src/
    ├── main/
    │   ├── java/com/example/studentmanagement/
    │   │   ├── Day06OpenApiDocumentationApplication.java
    │   │   ├── controller/StudentController.java
    │   │   ├── entity/Student.java
    │   │   ├── exception/StudentNotFoundException.java
    │   │   ├── repository/StudentRepository.java
    │   │   └── service/StudentService.java
    │   └── resources/application.properties
    └── test/java/com/example/studentmanagement/
        └── OpenApiSmokeTest.java
```

---

## How to Run & Verify

```bash
mvn test
mvn spring-boot:run
```

Then open `http://localhost:8080/swagger-ui.html` in your browser to test the documented GET, POST, PUT, and DELETE endpoints interactively.
