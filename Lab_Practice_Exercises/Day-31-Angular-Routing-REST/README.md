# Day 31 - Angular Routing and REST API Integration

## Project Description
This Angular 19 application implements multi-page routing (`RouterLink`, `RouterOutlet`, `ActivatedRoute`) and integrates with the Spring Boot Student Management REST API (`http://localhost:8080/students`) using `HttpClient` (`provideHttpClient()`) with loading indicators and error handling.

## Routes Configured
| Route | Component | Purpose |
|---|---|---|
| `/home` | `HomeComponent` | Landing page with quick navigation |
| `/students` | `StudentListComponent` | Fetches & displays all students, supports delete |
| `/students/:id` | `StudentDetailComponent` | Reads `:id` via `ActivatedRoute` and fetches student |
| `/add-student` | `AddStudentComponent` | Submits new student via `POST /students` |

## How to Run
1. Start the Spring Boot Student Management backend on `http://localhost:8080` (with CORS enabled).
2. Run the Angular app:
```bash
npm install
npm start
```

## Author
Basava Sai Teja
