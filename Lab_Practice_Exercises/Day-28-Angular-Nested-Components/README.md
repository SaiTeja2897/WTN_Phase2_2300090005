# Day 28 - Nested Components and Component Communication

## Project Description
This Angular 19 application demonstrates parent-child component communication using `@Input()`, `@Output()`, and `EventEmitter` across `ParentComponent`, `ChildComponent`, and reusable `StudentCardComponent`.

## Component Hierarchy & Communication
- **`ParentComponent`**: Holds the `students` array and `activeStudent` state. Renders multiple `StudentCardComponent` instances and passes `activeStudent` to `ChildComponent`.
- **`StudentCardComponent`**: Receives `[student]` and `[isSelected]` via `@Input()`, and emits `(studentSelected)` via `@Output() EventEmitter<Student>`.
- **`ChildComponent`**: Receives `[selectedStudent]` via `@Input()` and emits `(bonusAwarded)` back to `ParentComponent` via `@Output()`.

## How to Run
```bash
npm install
npm start
```

## Author
Basava Sai Teja
