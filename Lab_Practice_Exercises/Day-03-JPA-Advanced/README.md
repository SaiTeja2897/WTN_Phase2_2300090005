# Day 03 - Spring Data JPA Advanced Operations

**Author:** Basava Sai Teja  
**Base Package:** `com.example.studentmanagement`  
**Spring Boot Version:** 3.4.2 (Java 17)

---

## Exercises Covered

1. **Exercise 1 — Pagination & Sorting**
   - Uses `Pageable`, `PageRequest`, `Sort`, and `Page<Student>` to serve paginated and sorted student records (`name`, `marks`, etc.).
   - Filters students belonging to a particular department with pagination.
2. **Exercise 2 — Entity Relationships**
   - `Student` ↔ `Address` (`@OneToOne` with `CascadeType.ALL`)
   - `Department` ↔ `Student` (`@OneToMany` / `@ManyToOne`)
   - `Student` ↔ `Course` (`@ManyToMany` via `student_courses` join table)
3. **Exercise 3 — Custom JPQL Queries**
   - `@Query` methods in `StudentRepository`:
     - `findTopScorers(minMarks, Pageable)`
     - `findByDepartmentAndMinMarks(deptName, minMarks)`
     - `findByCity(city)`
     - `findByCourseTitle(courseTitle)`

---

## Project Structure

```text
Day-03-JPA-Advanced/
├── pom.xml
├── README.md
├── screenshots/
│   └── .gitkeep
└── src/
    ├── main/
    │   ├── java/com/example/studentmanagement/
    │   │   ├── Day03JpaAdvancedApplication.java
    │   │   ├── config/DataLoader.java
    │   │   ├── controller/StudentController.java
    │   │   ├── entity/
    │   │   │   ├── Address.java
    │   │   │   ├── Course.java
    │   │   │   ├── Department.java
    │   │   │   └── Student.java
    │   │   ├── repository/
    │   │   │   ├── AddressRepository.java
    │   │   │   ├── CourseRepository.java
    │   │   │   ├── DepartmentRepository.java
    │   │   │   └── StudentRepository.java
    │   │   └── service/StudentService.java
    │   └── resources/application.properties
    └── test/java/com/example/studentmanagement/
        └── StudentRepositoryTest.java
```

---

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students?page=0&size=5&sortBy=name&direction=asc` | Paginated & sorted students |
| GET | `/api/students/sorted?sortBy=marks&direction=desc` | All students sorted by field |
| GET | `/api/students/department/{deptName}?page=0&size=5` | Students by department (paginated) |
| GET | `/api/students/top-scorers?minMarks=85&page=0&size=5` | Top scorers via JPQL |
| GET | `/api/students/search/dept-marks?department=Computer Science&minMarks=80` | Filter by department & min marks |
| GET | `/api/students/search/city?city=Hyderabad` | Filter by city (One-to-One join) |
| GET | `/api/students/search/course?title=Spring Boot` | Filter by course title (Many-to-Many join) |
| GET | `/api/students/{id}` | Get student by ID |
| POST | `/api/students` | Create student |

---

## How to Run & Verify

```bash
mvn test
mvn spring-boot:run
```

- H2 Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:studentdb`, User: `sa`, Password: empty)
- MySQL config is available in `application.properties` (commented out; set `DB_PASSWORD` if enabled).

> **Note:** An earlier MySQL-based variant is also kept under `student-management/` for reference; run the root project above for the H2-backed version.
