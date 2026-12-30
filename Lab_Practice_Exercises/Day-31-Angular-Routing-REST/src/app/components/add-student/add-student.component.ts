import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="card">
      <h2>Add New Student</h2>

      @if (errorMessage) {
        <div class="error">{{ errorMessage }}</div>
      }

      <form (ngSubmit)="submitStudent()">
        <label>
          Student Name:
          <input type="text" [(ngModel)]="student.studentName" name="studentName" required />
        </label>
        <label>
          Department:
          <input type="text" [(ngModel)]="student.department" name="department" required />
        </label>
        <label>
          Email:
          <input type="email" [(ngModel)]="student.email" name="email" required />
        </label>
        <label>
          Marks:
          <input type="number" [(ngModel)]="student.marks" name="marks" min="0" max="100" required />
        </label>

        <button type="submit" [disabled]="submitting">
          {{ submitting ? 'Saving...' : 'Save Student' }}
        </button>
      </form>
    </section>
  `,
  styles: [`
    .card { max-width: 520px; background: #fff; padding: 1.5rem; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    h2 { color: #1e3a8a; margin-top: 0; }
    label { display: block; margin-bottom: 0.85rem; font-size: 0.92rem; }
    input {
      width: 100%; padding: 0.5rem 0.65rem; margin-top: 0.25rem;
      border: 1px solid #d1d5db; border-radius: 6px; box-sizing: border-box;
    }
    button { background: #2563eb; color: #fff; border: none; padding: 0.6rem 1.1rem; border-radius: 6px; cursor: pointer; }
    button:disabled { background: #9ca3af; }
    .error { background: #fef2f2; color: #991b1b; padding: 0.75rem 1rem; border-radius: 6px; margin-bottom: 1rem; }
  `],
})
export class AddStudentComponent {
  private readonly studentApi = inject(StudentApiService);
  private readonly router = inject(Router);

  student: Student = { studentName: '', department: '', email: '', marks: 0 };
  submitting = false;
  errorMessage = '';

  submitStudent(): void {
    this.submitting = true;
    this.errorMessage = '';
    this.studentApi.createStudent(this.student).subscribe({
      next: () => {
        this.submitting = false;
        this.router.navigate(['/students']);
      },
      error: (err) => {
        this.submitting = false;
        this.errorMessage = `Failed to create student (${err.status || 'Network Error'}).`;
      },
    });
  }
}
