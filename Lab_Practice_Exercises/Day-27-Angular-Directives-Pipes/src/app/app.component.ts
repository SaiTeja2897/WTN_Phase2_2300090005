import { Component } from '@angular/core';
import {
  CommonModule,
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  LowerCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { FormsModule } from '@angular/forms';

interface StudentRecord {
  id: number;
  name: string;
  department: 'CSE' | 'ECE' | 'IT' | 'AI & DS';
  email: string;
  marks: number;
  scholarship: number;
  enrolledDate: Date;
  gradeTier: 'Distinction' | 'First' | 'Pass';
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    UpperCasePipe,
    LowerCasePipe,
    DatePipe,
    CurrencyPipe,
    DecimalPipe,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  selectedDepartment = 'ALL';
  showLegacyDirectives = false;

  departments = ['ALL', 'CSE', 'ECE', 'IT', 'AI & DS'];

  students: StudentRecord[] = [
    {
      id: 101,
      name: 'Basava Sai Teja',
      department: 'CSE',
      email: 'TEJA@EXAMPLE.COM',
      marks: 94.567,
      scholarship: 25000,
      enrolledDate: new Date(2025, 6, 14),
      gradeTier: 'Distinction',
    },
    {
      id: 102,
      name: 'Ananya Sharma',
      department: 'ECE',
      email: 'ANANYA@EXAMPLE.COM',
      marks: 86.25,
      scholarship: 15000,
      enrolledDate: new Date(2025, 6, 18),
      gradeTier: 'First',
    },
    {
      id: 103,
      name: 'Rahul Verma',
      department: 'IT',
      email: 'RAHUL@EXAMPLE.COM',
      marks: 72.4,
      scholarship: 5000,
      enrolledDate: new Date(2025, 7, 2),
      gradeTier: 'Pass',
    },
    {
      id: 104,
      name: 'Sneha Reddy',
      department: 'AI & DS',
      email: 'SNEHA@EXAMPLE.COM',
      marks: 91.8,
      scholarship: 22000,
      enrolledDate: new Date(2025, 7, 9),
      gradeTier: 'Distinction',
    },
  ];

  get filteredStudents(): StudentRecord[] {
    if (this.selectedDepartment === 'ALL') {
      return this.students;
    }
    return this.students.filter((s) => s.department === this.selectedDepartment);
  }
}
