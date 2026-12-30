# Day 18 — Composable Components and Form Handling

**Author:** Basava Sai Teja  
**Program:** Wipro TalentNext Phase 2

## Overview
Demonstrates composable form field wrappers, controlled forms with client-side validation, and uncontrolled forms using `useRef`.

## Components Implemented
- `src/components/FormField.jsx` — Composable wrapper rendering label, input children, and validation error message.
- `src/components/StudentRegistrationForm.jsx` — Controlled form with Student Name, Roll Number (alphanumeric regex), Email (email regex), Department, and Gender, displaying a confirmation card upon valid submission.
- `src/components/UncontrolledForm.jsx` — Uncontrolled form reading DOM inputs via `useRef`.

## How to Run

```bash
npm install
npm run dev
```
