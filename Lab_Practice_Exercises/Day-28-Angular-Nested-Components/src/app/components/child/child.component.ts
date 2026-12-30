import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-child',
  standalone: true,
  template: `
    <div class="child-panel">
      <h3>ChildComponent (Selected Student Inspector)</h3>
      @if (selectedStudent) {
        <div class="details">
          <p><strong>ID:</strong> {{ selectedStudent.studentId }}</p>
          <p><strong>Name:</strong> {{ selectedStudent.studentName }}</p>
          <p><strong>Department:</strong> {{ selectedStudent.department }}</p>
          <p><strong>Email:</strong> {{ selectedStudent.email }}</p>
          <p><strong>Marks:</strong> {{ selectedStudent.marks }}</p>
          <button (click)="awardBonus()">Send +2 Bonus to Parent (&#64;Output)</button>
        </div>
      } @else {
        <p class="hint">Click "Select Student" on any StudentCardComponent below to inspect here.</p>
      }
    </div>
  `,
  styles: [`
    .child-panel {
      background: #ffffff;
      border-left: 5px solid #2563eb;
      border-radius: 10px;
      padding: 1.25rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      margin-bottom: 1.5rem;
    }
    h3 { margin-top: 0; color: #1e3a8a; }
    .details p { margin: 0.35rem 0; }
    button {
      margin-top: 0.75rem;
      background: #7c3aed;
      color: #fff;
      border: none;
      padding: 0.5rem 0.9rem;
      border-radius: 6px;
      cursor: pointer;
    }
    .hint { color: #6b7280; margin: 0; }
  `],
})
export class ChildComponent {
  @Input() selectedStudent: Student | null = null;
  @Output() bonusAwarded = new EventEmitter<Student>();

  awardBonus(): void {
    if (this.selectedStudent) {
      this.bonusAwarded.emit(this.selectedStudent);
    }
  }
}
