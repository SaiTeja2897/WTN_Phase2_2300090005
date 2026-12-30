# Course Service (Port 8082)

Independent microservice managing course catalog in its own `course_db` database.

## Run
```bash
mvn spring-boot:run
```

## Postman Test Guide (`http://localhost:8082/api/courses`)
- `POST /api/courses`
  ```json
  { "courseCode": "CS101", "courseName": "Spring Microservices", "credits": 4, "department": "CSE" }
  ```
- `GET /api/courses`
- `GET /api/courses/1`
- `PUT /api/courses/1`
- `DELETE /api/courses/1`
