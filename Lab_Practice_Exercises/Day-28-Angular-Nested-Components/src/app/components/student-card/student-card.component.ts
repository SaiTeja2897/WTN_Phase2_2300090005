import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-card',
  standalone: true,
  template: `
    <div class="student-card" [class.selected]="isSelected">
      <div class="card-top">
        <span class="id-pill">#{{ student.studentId }}</span>
        <span class="dept-pill">{{ student.department }}</span>
      </div>
      <h3>{{ student.studentName }}</h3>
      <p class="email">{{ student.email }}</p>
      <p class="marks">Marks: <strong>{{ student.marks }} / 100</strong></p>
      <button (click)="selectStudent()">
        {{ isSelected ? 'Selected' : 'Select Student' }}
      </button>
    </div>
  `,
  styles: [`
    .student-card {
      background: #ffffff;
      border: 2px solid #e5e7eb;
      border-radius: 10px;
      padding: 1.1rem;
      transition: border-color 0.2s, box-shadow 0.2s;
    }
    .student-card.selected {
      border-color: #2563eb;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.15);
    }
    .card-top { display: flex; justify-content: space-between; margin-bottom: 0.6rem; }
    .id-pill, .dept-pill {
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
    }
    .id-pill { background: #f3f4f6; color: #374151; }
    .dept-pill { background: #dbeafe; color: #1e40af; }
    h3 { margin: 0 0 0.25rem; color: #111827; }
    .email { margin: 0 0 0.5rem; color: #6b7280; font-size: 0.88rem; }
    .marks { margin: 0 0 0.9rem; font-size: 0.92rem; }
    button {
      width: 100%;
      background: #2563eb;
      color: #fff;
      border: none;
      padding: 0.5rem;
      border-radius: 6px;
      cursor: pointer;
    }
    .student-card.selected button { background: #059669; }
  `],
})
export class StudentCardComponent {
  @Input({ required: true }) student!: Student;
  @Input() isSelected = false;
  @Output() studentSelected = new EventEmitter<Student>();

  selectStudent(): void {
    this.studentSelected.emit(this.student);
  }
}
