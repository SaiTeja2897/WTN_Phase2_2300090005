# Day 32 - Angular Forms

## Project Description
This Angular 19 application demonstrates both **Template-Driven Forms** (`FormsModule`) and **Reactive Forms** (`ReactiveFormsModule`, `FormBuilder`, `Validators`) with validation error messages and REST API submission via `HttpClient` (`http://localhost:8080/students`).

## Validations Implemented
- **Template-Driven Form**: `required`, `minlength`, `email`, `min`, `max`
- **Reactive Form**: `Validators.required`, `Validators.minLength(3)`, `Validators.pattern(/^[A-Za-z ]+$/)`, `Validators.email`, `Validators.min(0)`, `Validators.max(100)`

## How to Run
```bash
npm install
npm start
```

## Author
Basava Sai Teja
