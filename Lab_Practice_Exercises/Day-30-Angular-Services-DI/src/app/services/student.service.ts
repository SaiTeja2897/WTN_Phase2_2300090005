import { Injectable } from '@angular/core';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = [
    { studentId: 1, studentName: 'Basava Sai Teja', department: 'CSE', email: 'teja@example.com', marks: 94 },
    { studentId: 2, studentName: 'Ananya Sharma', department: 'ECE', email: 'ananya@example.com', marks: 88 },
    { studentId: 3, studentName: 'Rahul Verma', department: 'IT', email: 'rahul@example.com', marks: 81 },
    { studentId: 4, studentName: 'Sneha Reddy', department: 'AI & DS', email: 'sneha@example.com', marks: 92 },
  ];

  private nextId = 5;

  getStudents(): Student[] {
    return [...this.students];
  }

  getStudentById(id: number): Student | undefined {
    return this.students.find((s) => s.studentId === id);
  }

  addStudent(student: Omit<Student, 'studentId'>): Student {
    const created: Student = { ...student, studentId: this.nextId++ };
    this.students.push(created);
    return created;
  }

  updateStudent(id: number, updated: Omit<Student, 'studentId'>): Student | undefined {
    const index = this.students.findIndex((s) => s.studentId === id);
    if (index === -1) return undefined;
    this.students[index] = { ...updated, studentId: id };
    return this.students[index];
  }

  deleteStudent(id: number): boolean {
    const before = this.students.length;
    this.students = this.students.filter((s) => s.studentId !== id);
    return this.students.length < before;
  }
}
