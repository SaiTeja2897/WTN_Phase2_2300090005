
# Student Management REST API

## Project Description
This project is a simple Student Management REST API developed using Spring Boot. It allows users to perform basic CRUD operations on student records.

## Technologies Used
- Java
- Spring Boot
- REST API
- Maven
- Postman
- VS Code

## Student Details
The Student class contains the following fields:
- studentId
- studentName
- department
- email
- marks

## REST API Endpoints

| Operation | HTTP Method | Endpoint |
|---|---|---|
| Add Student | POST | /students |
| Get All Students | GET | /students |
| Get Student by ID | GET | /students/{id} |
| Update Student | PUT | /students/{id} |
| Delete Student | DELETE | /students/{id} |

## API Testing
All REST APIs were tested successfully using Postman.

## Screenshots
Screenshots of all five API operations are available in the screenshots folder.

- POST - Add Student
- GET - All Students
- GET - Student by ID
- PUT - Update Student
- DELETE - Delete Student

## How to Run the Project

1. Clone or download the project.
2. Open the project in VS Code.
3. Run the following command in the terminal:

   .\mvnw.cmd spring-boot:run

4. The application runs on:

   http://localhost:8080

## Note
Student data is stored temporarily in memory. Data will be lost when the application restarts.

## Developed By
Basava Sai Teja
