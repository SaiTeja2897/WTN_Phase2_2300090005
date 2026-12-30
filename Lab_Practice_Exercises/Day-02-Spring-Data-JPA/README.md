# Day 02 - Spring Data JPA

**Author:** Basava Sai Teja  
**Base Package:** `com.example.student_management`  
**Java Version:** 17

---

## Project Structure

The Spring Boot project lives inside the `student-management/` subfolder:

```text
Day-02-Spring-Data-JPA/
├── README.md
├── screenshots/
│   └── .gitkeep
└── student-management/
    ├── pom.xml
    ├── mvnw / mvnw.cmd
    └── src/main/java/com/example/student_management/
        ├── Student.java
        ├── StudentController.java
        ├── StudentManagementApplication.java
        └── StudentRepository.java
```

---

## REST API Endpoints

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Get All Students | GET | `/students` |
| Add Student | POST | `/students` |
| Get Student by ID | GET | `/students/{id}` |
| Update Student | PUT | `/students/{id}` |
| Delete Student | DELETE | `/students/{id}` |

---

## How to Run

1. Navigate to `student-management/`:
   ```powershell
   cd student-management
   ```
2. Ensure MySQL is running and configured in `src/main/resources/application.properties`.
3. Start the application:
   ```powershell
   .\mvnw.cmd spring-boot:run
   ```
