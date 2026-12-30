# Student Service (Port 8081)

Independent microservice managing student records in its own `student_db` database.

## Run
```bash
mvn spring-boot:run
```

## Postman Test Guide (`http://localhost:8081/api/students`)
- `POST /api/students`
  ```json
  { "name": "Basava Sai Teja", "email": "teja@example.com", "department": "CSE", "courseId": 1 }
  ```
- `GET /api/students`
- `GET /api/students/1`
- `PUT /api/students/1`
- `DELETE /api/students/1`
