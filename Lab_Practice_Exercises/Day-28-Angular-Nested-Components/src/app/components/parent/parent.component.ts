import { Component } from '@angular/core';
import { Student } from '../../models/student.model';
import { ChildComponent } from '../child/child.component';
import { StudentCardComponent } from '../student-card/student-card.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent, StudentCardComponent],
  template: `
    <section>
      <app-child
        [selectedStudent]="activeStudent"
        (bonusAwarded)="onBonusAwarded($event)">
      </app-child>

      <h2 class="section-title">Student Cards (ParentComponent &rarr; StudentCardComponent)</h2>
      <div class="cards-grid">
        @for (student of students; track student.studentId) {
          <app-student-card
            [student]="student"
            [isSelected]="activeStudent?.studentId === student.studentId"
            (studentSelected)="onStudentSelected($event)">
          </app-student-card>
        }
      </div>
    </section>
  `,
  styles: [`
    .section-title { color: #1f2937; margin-bottom: 1rem; font-size: 1.15rem; }
    .cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1rem;
    }
  `],
})
export class ParentComponent {
  students: Student[] = [
    { studentId: 1, studentName: 'Basava Sai Teja', department: 'CSE', email: 'teja@example.com', marks: 94 },
    { studentId: 2, studentName: 'Ananya Sharma', department: 'ECE', email: 'ananya@example.com', marks: 88 },
    { studentId: 3, studentName: 'Rahul Verma', department: 'IT', email: 'rahul@example.com', marks: 81 },
    { studentId: 4, studentName: 'Sneha Reddy', department: 'AI & DS', email: 'sneha@example.com', marks: 92 },
  ];

  activeStudent: Student | null = this.students[0];

  onStudentSelected(student: Student): void {
    this.activeStudent = student;
  }

  onBonusAwarded(student: Student): void {
    student.marks = Math.min(100, student.marks + 2);
  }
}
