# Marks Service (Port 8083)

Independent microservice managing student marks in its own `marks_db` database.

## Run
```bash
mvn spring-boot:run
```

## Postman Test Guide (`http://localhost:8083/api/marks`)
- `POST /api/marks`
  ```json
  { "studentId": 1, "courseId": 1, "score": 91 }
  ```
- `GET /api/marks`
- `GET /api/marks/1`
- `GET /api/marks/student/1`
- `DELETE /api/marks/1`
