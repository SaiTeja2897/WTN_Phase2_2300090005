# Day 05 - Spring Testing and Mocking

**Author:** Basava Sai Teja  
**Base Package:** `com.example.studentmanagement`  
**Spring Boot Version:** 3.4.2 (Java 17)

---

## Exercises Covered

1. **Exercise 1 & 2 — JUnit 5 Unit Tests (`StudentServiceTest.java`)**
   - Student creation
   - Student retrieval (by ID and list all)
   - Student not found (`StudentNotFoundException`)
   - Student deletion (success and not-found guard)
2. **Exercise 3 — Mockito**
   - `@ExtendWith(MockitoExtension.class)`, `@Mock`, `@InjectMocks`
   - `when(...).thenReturn(...)` stubbing and `verify(..., times/never)` assertions.
3. **Exercise 4 — REST Integration Tests (`StudentControllerIntegrationTest.java`)**
   - `@SpringBootTest` + `@AutoConfigureMockMvc` with `MockMvc` testing `POST`, `GET`, `PUT`, and `DELETE` on `/api/students`.

---

## Project Structure

```text
Day-05-Spring-Testing/
├── pom.xml
├── README.md
├── screenshots/
│   └── .gitkeep
└── src/
    ├── main/
    │   ├── java/com/example/studentmanagement/
    │   │   ├── Day05SpringTestingApplication.java
    │   │   ├── controller/StudentController.java
    │   │   ├── entity/Student.java
    │   │   ├── exception/StudentNotFoundException.java
    │   │   ├── repository/StudentRepository.java
    │   │   └── service/StudentService.java
    │   └── resources/application.properties
    └── test/java/com/example/studentmanagement/
        ├── StudentControllerIntegrationTest.java
        └── StudentServiceTest.java
```

---

## How to Run Tests

```bash
mvn test
```
