# Day 24 - TypeScript Fundamentals

## Project Description
This project introduces TypeScript fundamentals for the Student Management domain, covering primitive types, arrays, tuples, union types, typed functions, control flow, interfaces (`IStudent`, `IGradable`), classes (`Student`), and inheritance (`GraduateStudent extends Student`).

## Technologies Used
- TypeScript 5.7
- Node.js
- VS Code

## Project Structure
```text
Day-24-TypeScript/
├── package.json
├── tsconfig.json
├── README.md
├── screenshots/
│   └── .gitkeep
└── src/
    ├── basics.ts
    └── student.ts
```

## Key Concepts Covered
1. **`src/basics.ts`**:
   - Strong typing with `string`, `number`, `boolean`, tuples, and union types.
   - Typed arrays (`string[]`, `number[]`) and functions with default parameters and arrow functions.
   - Loops (`for`, `for..of`) and conditional logic (`if-else`, ternary).
2. **`src/student.ts`**:
   - Interfaces `IStudent` and `IGradable`.
   - `Student` class with constructor, `calculateGrade()`, `isPassed()`, and `getDetails()`.
   - `GraduateStudent` subclass overriding `getDetails()`.
   - Polymorphic array of `Student` objects.

## How to Run
```bash
npm install
npm run start:basics
npm run start:student
```

## Author
Basava Sai Teja
