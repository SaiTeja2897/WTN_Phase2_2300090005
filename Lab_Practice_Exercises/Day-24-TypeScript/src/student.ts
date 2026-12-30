// Day 24 - TypeScript OOP: Interfaces, Classes, Inheritance, and Object Arrays

export interface IStudent {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
  getDetails(): string;
}

export interface IGradable {
  calculateGrade(): string;
  isPassed(): boolean;
}

export class Student implements IStudent, IGradable {
  public studentId: number;
  public studentName: string;
  public department: string;
  public email: string;
  public marks: number;

  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number
  ) {
    this.studentId = studentId;
    this.studentName = studentName;
    this.department = department;
    this.email = email;
    this.marks = marks;
  }

  public calculateGrade(): string {
    if (this.marks >= 90) return "A+";
    if (this.marks >= 80) return "A";
    if (this.marks >= 70) return "B";
    if (this.marks >= 60) return "C";
    return "F";
  }

  public isPassed(): boolean {
    return this.marks >= 40;
  }

  public getDetails(): string {
    return `[ID: ${this.studentId}] ${this.studentName} | Dept: ${this.department} | Email: ${this.email} | Marks: ${this.marks} | Grade: ${this.calculateGrade()}`;
  }
}

export class GraduateStudent extends Student {
  public thesisTopic: string;
  public advisorName: string;

  constructor(
    studentId: number,
    studentName: string,
    department: string,
    email: string,
    marks: number,
    thesisTopic: string,
    advisorName: string
  ) {
    super(studentId, studentName, department, email, marks);
    this.thesisTopic = thesisTopic;
    this.advisorName = advisorName;
  }

  public override getDetails(): string {
    return `${super.getDetails()} | Thesis: "${this.thesisTopic}" (Advisor: ${this.advisorName})`;
  }
}

// Array of Student objects (demonstrating polymorphism with GraduateStudent)
const students: Student[] = [
  new Student(1, "Basava Sai Teja", "CSE", "teja@example.com", 94),
  new Student(2, "Priya Nair", "ECE", "priya@example.com", 85),
  new Student(3, "Kiran Kumar", "IT", "kiran@example.com", 72),
  new GraduateStudent(
    4,
    "Sneha Reddy",
    "AI & DS",
    "sneha@example.com",
    91,
    "Explainable AI in Healthcare",
    "Dr. Arvind Rao"
  ),
  new GraduateStudent(
    5,
    "Vikram Joshi",
    "CSE",
    "vikram@example.com",
    66,
    "Distributed Microservices Observability",
    "Dr. Meera Iyer"
  ),
];

console.log("=== Student Directory ===");
students.forEach((student) => {
  console.log(student.getDetails());
  console.log(`   Passed: ${student.isPassed() ? "Yes" : "No"}`);
});
