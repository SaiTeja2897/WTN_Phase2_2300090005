import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Student {
  studentId: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="card">
      <h2>Student Directory</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
            <th>Marks</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let student of students">
            <td>{{ student.studentId }}</td>
            <td>{{ student.studentName }}</td>
            <td>{{ student.department }}</td>
            <td>{{ student.email }}</td>
            <td>{{ student.marks }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  `,
  styles: [`
    .card {
      background: #ffffff;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    h2 { color: #1e3a8a; margin-bottom: 1rem; }
    table { width: 100%; border-collapse: collapse; }
    th, td {
      padding: 0.75rem;
      text-align: left;
      border-bottom: 1px solid #e5e7eb;
    }
    th { background: #eff6ff; color: #1e3a8a; }
  `],
})
export class StudentComponent {
  students: Student[] = [
    { studentId: 1, studentName: 'Basava Sai Teja', department: 'CSE', email: 'teja@example.com', marks: 94 },
    { studentId: 2, studentName: 'Ananya Sharma', department: 'ECE', email: 'ananya@example.com', marks: 88 },
    { studentId: 3, studentName: 'Rahul Verma', department: 'IT', email: 'rahul@example.com', marks: 81 },
  ];
}
