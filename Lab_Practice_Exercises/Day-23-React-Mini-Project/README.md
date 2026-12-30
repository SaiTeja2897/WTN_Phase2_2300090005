# Day 23 — React Student Management Mini-Project

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2

## Overview
Capstone React 18 Student Management application combining all concepts from Days 14–22:
- **React Router v6**: Multi-page navigation (`/`, `/students`, `/students/:id`, `/calculator`, `/dashboard`, `/login`).
- **Context API & Auth**: `AuthContext.jsx` + `ProtectedRoute.jsx` protecting `/dashboard`.
- **Dashboard**: Live KPI cards (total students, average marks, pass rate, department breakdown).
- **Student CRUD + Search/Filter**: Create, read, update, delete, search by name/roll/email, and filter by department.
- **Marks & Grade Calculator**: Computes total, average, grade (`A+` to `F`), and Pass/Fail status.
- **Spring Boot API Integration + Graceful Fallback**: Connects to `http://localhost:8080/students` via `axios` and automatically falls back to local mock state if the backend is offline.

## How to Run

```bash
npm install
npm run dev
```
