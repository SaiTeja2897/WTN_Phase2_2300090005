# Day 22 — ReactJS Evaluation and Backend Integration

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2

## Overview
Full-stack React CRUD application integrating with a Spring Boot REST API (`http://localhost:8080/students`) using `axios`.

## Features Implemented
- **Student Registration (`POST /students`)**
- **Student List (`GET /students`)**
- **Student Update (`PUT /students/{id}`)**
- **Student Delete (`DELETE /students/{id}`)**
- **Live Student Search** by name, email, or department
- **Loading Spinner** (`LoadingSpinner.jsx`) and **Error Handling** with retry action

## Key Files
- `src/services/studentApi.js` — Axios service layer targeting `http://localhost:8080/students`.
- `src/components/StudentForm.jsx` — Reusable form for creating and updating students.
- `src/components/LoadingSpinner.jsx` — Animated loading indicator.
- `src/App.jsx` — Main CRUD state, search filter, and API error handling.

## How to Run

1. Start your Spring Boot backend on port `8080` with `@CrossOrigin` enabled for `http://localhost:5173`.
2. Start the React app:
```bash
npm install
npm run dev
```
