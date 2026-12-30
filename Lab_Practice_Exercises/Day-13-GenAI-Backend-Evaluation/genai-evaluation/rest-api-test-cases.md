# GenAI-Generated REST API Test Cases (Student Management Microservices)

## 1. Prompt Used
> "Generate comprehensive REST API test cases (positive, negative, boundary, and integration) for `/api/students`, `/api/courses`, and `/api/marks` endpoints in our Spring Boot Student Management Microservices."

## 2. Test Cases Table

| ID | Service | Endpoint | Method | Scenario | Input Payload / Params | Expected Status | Expected Response |
|---|---|---|---|---|---|---|---|
| TC-01 | Course | `/api/courses` | `POST` | Create valid course | `{"courseCode":"CS101","courseName":"Microservices","credits":4}` | `201 Created` | Course JSON with generated `id` |
| TC-02 | Course | `/api/courses` | `POST` | Missing courseCode | `{"courseCode":"","courseName":"Microservices","credits":4}` | `400 Bad Request` | Validation error on `courseCode` |
| TC-03 | Student | `/api/students` | `POST` | Register valid student | `{"name":"Basava Sai Teja","email":"teja@example.com","courseId":1}` | `201 Created` | Student JSON + Kafka `student-events` published |
| TC-04 | Student | `/api/students` | `POST` | Invalid email format | `{"name":"Teja","email":"not-an-email","courseId":1}` | `400 Bad Request` | Validation error on `email` |
| TC-05 | Student | `/api/students/999` | `GET` | Non-existent student | `id = 999` | `404 Not Found` | `Student not found: 999` |
| TC-06 | Student | `/api/students/1/course/1?fail=true` | `GET` | Downstream Course failure | `fail=true` | `200 OK` | Resilience4J `courseFallback` payload (`"fallback": true`) |
| TC-07 | Marks | `/api/marks` | `POST` | Score out of range | `{"studentId":1,"courseId":1,"score":105}` | `400 Bad Request` | Validation error (`Score must be <= 100`) |
| TC-08 | Marks | `/api/marks` | `GET` | Verify Kafka consumer | After TC-03 | `200 OK` | Auto-created `PENDING_EXAM` record for student 1 |
| TC-09 | Gateway | `http://localhost:8080/api/students` | `GET` | Discovery routing | Gateway route `lb://STUDENT-SERVICE` | `200 OK` | Proxied list of students |
