# Day-03 – Spring Data JPA Advanced Operations

This project covers the Day-03 topics from the Wipro TalentNext Hands-on Lab Exercises.

## Topics covered

1. Pagination – retrieve students page by page.
2. Sorting – sort students by name, marks, email, or ID.
3. Department filtering – retrieve students in a selected department.
4. Entity relationships:
   - Student ↔ Address: One-to-One
   - Department → Students: One-to-Many (Student owns the Many-to-One side)
   - Students ↔ Courses: Many-to-Many
5. Custom JPQL queries.

## Requirements

- Java 17
- Maven (or use the Maven wrapper if added)
- MySQL Server

## 1. Create the database

Run this in MySQL:

```sql
CREATE DATABASE studentdb_day3;
```

## 2. Configure the database password

The application reads the password from the `DB_PASSWORD` environment variable.
In PowerShell, set it before starting the app:

```powershell
$env:DB_PASSWORD="your_actual_mysql_password"
```

Optional overrides:

```powershell
$env:DB_URL="jdbc:mysql://localhost:3306/studentdb_day3"
$env:DB_USERNAME="root"
```

Do not commit your real database password to GitHub.

## 3. Run the application

From this `student-management` folder:

```powershell
mvn spring-boot:run
```

Or, if Maven is not installed and you add/use the Maven wrapper:

```powershell
.\mvnw.cmd spring-boot:run
```

The application runs at `http://localhost:8083`.

## 4. Create sample departments

POST `http://localhost:8083/api/departments`

```json
{
  "departmentName": "Computer Science and IT"
}
```

POST `http://localhost:8083/api/departments`

```json
{
  "departmentName": "Electronics"
}
```

Note the generated department IDs from the responses.

## 5. Create sample courses

POST `http://localhost:8083/api/courses`

```json
{
  "courseName": "Java"
}
```

POST `http://localhost:8083/api/courses`

```json
{
  "courseName": "Database Management Systems"
}
```

Note the generated course IDs from the responses.

## 6. Create students with relationships

Replace department and course IDs with the IDs returned above.

POST `http://localhost:8083/api/students`

```json
{
  "studentName": "Sai Teja",
  "email": "saiteja@example.com",
  "marks": 95.0,
  "address": {
    "street": "Main Road",
    "city": "Vijayawada",
    "state": "Andhra Pradesh",
    "postalCode": "520001"
  },
  "department": {
    "id": 1
  },
  "courses": [
    { "id": 1 },
    { "id": 2 }
  ]
}
```

Create at least five students with different names, marks, departments, and courses so pagination and sorting are easy to verify. Use a different email for every student.

## 7. Test the required operations

| Purpose | Method and URL |
|---|---|
| Get all students | GET `/api/students` |
| Pagination | GET `/api/students/page?page=0&size=2` |
| Next page | GET `/api/students/page?page=1&size=2` |
| Sort by name | GET `/api/students/sort?sortBy=studentName&direction=asc` |
| Sort by marks, highest first | GET `/api/students/sort?sortBy=marks&direction=desc` |
| Students in a department | GET `/api/students/department/Computer%20Science%20and%20IT` |
| Department pagination | GET `/api/students/department/Computer%20Science%20and%20IT/page?page=0&size=2` |
| Custom JPQL: marks above 80 | GET `/api/students/marks-above/80` |
| Get one student | GET `/api/students/1` |
| Get departments | GET `/api/departments` |
| Get courses | GET `/api/courses` |

## 8. Verify in MySQL

```sql
USE studentdb_day3;
SHOW TABLES;
SELECT * FROM students;
SELECT * FROM address;
SELECT * FROM department;
SELECT * FROM course;
SELECT * FROM student_courses;
```

Hibernate creates/updates the tables because `spring.jpa.hibernate.ddl-auto=update` is configured.

## Expected learning outcome

You should be able to explain how `Pageable` and `Sort` work, how the three JPA relationships are mapped, and how a JPQL query retrieves students based on marks.

## Important notes

- Page numbers start at `0`.
- Create departments and courses before creating students.
- Use the actual generated IDs in the student JSON.
- The project uses a separate database named `studentdb_day3`, so it will not alter the Day-02 `studentdb` database.
- Do not upload passwords, `.env` files, or local secrets to GitHub.
