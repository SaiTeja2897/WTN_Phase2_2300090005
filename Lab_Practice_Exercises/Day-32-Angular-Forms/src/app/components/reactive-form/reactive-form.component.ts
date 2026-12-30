import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="card">
      <h2>Reactive Form (ReactiveFormsModule + Validators)</h2>
      <form [formGroup]="studentForm" (ngSubmit)="onSubmit()">
        <label>
          Student Name *
          <input type="text" formControlName="studentName" />
          @if (f['studentName'].invalid && (f['studentName'].dirty || f['studentName'].touched)) {
            <span class="error">
              @if (f['studentName'].errors?.['required']) { Student name is required. }
              @if (f['studentName'].errors?.['minlength']) { Must be at least 3 characters. }
              @if (f['studentName'].errors?.['pattern']) { Only letters and spaces allowed. }
            </span>
          }
        </label>

        <label>
          Department *
          <input type="text" formControlName="department" />
          @if (f['department'].invalid && (f['department'].dirty || f['department'].touched)) {
            <span class="error">
              @if (f['department'].errors?.['required']) { Department is required. }
              @if (f['department'].errors?.['minlength']) { Minimum 2 characters. }
            </span>
          }
        </label>

        <label>
          Email *
          <input type="email" formControlName="email" />
          @if (f['email'].invalid && (f['email'].dirty || f['email'].touched)) {
            <span class="error">
              @if (f['email'].errors?.['required']) { Email is required. }
              @if (f['email'].errors?.['email']) { Invalid email format. }
            </span>
          }
        </label>

        <label>
          Marks (0 - 100) *
          <input type="number" formControlName="marks" />
          @if (f['marks'].invalid && (f['marks'].dirty || f['marks'].touched)) {
            <span class="error">
              @if (f['marks'].errors?.['required']) { Marks are required. }
              @if (f['marks'].errors?.['min']) { Marks cannot be less than 0. }
              @if (f['marks'].errors?.['max']) { Marks cannot exceed 100. }
            </span>
          }
        </label>

        <button type="submit" [disabled]="studentForm.invalid || submitting">
          {{ submitting ? 'Submitting...' : 'Submit Reactive Form' }}
        </button>
      </form>

      @if (statusMessage) {
        <p class="status">{{ statusMessage }}</p>
      }
    </section>
  `,
  styles: [`
    .card { background: #fff; padding: 1.5rem; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    h2 { margin-top: 0; color: #065f46; }
    label { display: block; margin-bottom: 0.85rem; font-size: 0.9rem; }
    input {
      width: 100%; padding: 0.5rem 0.65rem; margin-top: 0.2rem;
      border: 1px solid #d1d5db; border-radius: 6px; box-sizing: border-box;
    }
    .error { display: block; color: #dc2626; font-size: 0.8rem; margin-top: 0.25rem; }
    button { background: #059669; color: #fff; border: none; padding: 0.6rem 1rem; border-radius: 6px; cursor: pointer; }
    button:disabled { background: #9ca3af; cursor: not-allowed; }
    .status { margin-top: 0.9rem; font-size: 0.9rem; color: #1e40af; }
  `],
})
export class ReactiveFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/students';

  submitting = false;
  statusMessage = '';

  studentForm = this.fb.group({
    studentName: ['', [Validators.required, Validators.minLength(3), Validators.pattern(/^[A-Za-z ]+$/)]],
    department: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  get f() {
    return this.studentForm.controls;
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.statusMessage = '';
    this.http.post(this.apiUrl, this.studentForm.value).subscribe({
      next: () => {
        this.submitting = false;
        this.statusMessage = 'Student registered via Reactive Form!';
        this.studentForm.reset({ marks: 0 });
      },
      error: (err) => {
        this.submitting = false;
        this.statusMessage = `Submission failed (${err.status || 'Backend Offline'}). Ensure Spring Boot is running on 8080.`;
      },
    });
  }
}
