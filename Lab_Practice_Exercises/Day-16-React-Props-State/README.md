# Day 16 — React Props and State

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2

## Overview
Demonstrates unidirectional data flow via React `props` and interactive UI state management using the `useState` hook.

## Components Implemented
- `src/components/StudentCard.jsx` — Accepts `studentId`, `studentName`, `department`, and `marks` as props and renders Pass/Fail status.
- `src/components/Counter.jsx` — Uses `useState` for increment, decrement, and reset operations.
- `src/components/MarksCalculator.jsx` — Accepts marks for 4 subjects, computes total and average, and displays `PASS` or `FAIL`.
- `src/components/StudentSearch.jsx` — Uses `useState` for live text search and department filtering, rendering matching `StudentCard` items.

## How to Run

```bash
npm install
npm run dev
```
