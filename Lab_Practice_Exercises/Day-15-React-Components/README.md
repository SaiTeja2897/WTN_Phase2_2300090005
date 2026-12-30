# Day 15 — React Components and JSX

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2

## Overview
Demonstrates modular React functional components, JSX syntax, and component composition by building a Student Directory Portal displaying 5 student records.

## Components Implemented
- `src/components/Header.jsx` — Application title bar and enrolled student count badge.
- `src/components/Footer.jsx` — Footer with dynamic year and attribution.
- `src/components/StudentCard.jsx` — Reusable card component rendering a single student summary.
- `src/components/StudentList.jsx` — Composes `StudentCard` for all 5 student records.
- `src/components/StudentDetails.jsx` — Displays detailed academic profile for the selected student.
- `src/App.jsx` — Root component composing `Header`, `StudentList`, `StudentDetails`, and `Footer`.

## How to Run

```bash
npm install
npm run dev
```
