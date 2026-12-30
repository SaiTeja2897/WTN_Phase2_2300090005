# Day 30 - Angular Services and Dependency Injection

## Project Description
This Angular 19 application refactors student data management out of `StudentComponent` into a root-provided `StudentService` using Angular Dependency Injection (`inject(StudentService)`).

## Service Methods Implemented (`StudentService`)
- `getStudents(): Student[]`
- `getStudentById(id: number): Student | undefined`
- `addStudent(student: Omit<Student, 'studentId'>): Student`
- `updateStudent(id: number, updated: Omit<Student, 'studentId'>): Student | undefined`
- `deleteStudent(id: number): boolean`

## How to Run
```bash
npm install
npm start
```

## Author
Basava Sai Teja
