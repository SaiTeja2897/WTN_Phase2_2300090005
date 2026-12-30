import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="card">
      <h2>Template-Driven Form (FormsModule)</h2>
      <form #regForm="ngForm" (ngSubmit)="onSubmit(regForm)" novalidate>
        <label>
          Student Name *
          <input
            type="text"
            name="studentName"
            [(ngModel)]="model.studentName"
            #nameCtrl="ngModel"
            required
            minlength="3" />
          @if (nameCtrl.invalid && (nameCtrl.dirty || nameCtrl.touched)) {
            <span class="error">
              @if (nameCtrl.errors?.['required']) { Name is required. }
              @if (nameCtrl.errors?.['minlength']) { Minimum 3 characters required. }
            </span>
          }
        </label>

        <label>
          Department *
          <input
            type="text"
            name="department"
            [(ngModel)]="model.department"
            #deptCtrl="ngModel"
            required />
          @if (deptCtrl.invalid && (deptCtrl.dirty || deptCtrl.touched)) {
            <span class="error">Department is required.</span>
          }
        </label>

        <label>
          Email *
          <input
            type="email"
            name="email"
            [(ngModel)]="model.email"
            #emailCtrl="ngModel"
            required
            email />
          @if (emailCtrl.invalid && (emailCtrl.dirty || emailCtrl.touched)) {
            <span class="error">Enter a valid email address.</span>
          }
        </label>

        <label>
          Marks (0 - 100) *
          <input
            type="number"
            name="marks"
            [(ngModel)]="model.marks"
            #marksCtrl="ngModel"
            required
            min="0"
            max="100" />
          @if (marksCtrl.invalid && (marksCtrl.dirty || marksCtrl.touched)) {
            <span class="error">Marks must be between 0 and 100.</span>
          }
        </label>

        <button type="submit" [disabled]="regForm.invalid || submitting">
          {{ submitting ? 'Submitting...' : 'Register Student' }}
        </button>
      </form>

      @if (statusMessage) {
        <p class="status">{{ statusMessage }}</p>
      }
    </section>
  `,
  styles: [`
    .card { background: #fff; padding: 1.5rem; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    h2 { margin-top: 0; color: #1e3a8a; }
    label { display: block; margin-bottom: 0.85rem; font-size: 0.9rem; }
    input {
      width: 100%; padding: 0.5rem 0.65rem; margin-top: 0.2rem;
      border: 1px solid #d1d5db; border-radius: 6px; box-sizing: border-box;
    }
    .error { display: block; color: #dc2626; font-size: 0.8rem; margin-top: 0.25rem; }
    button { background: #2563eb; color: #fff; border: none; padding: 0.6rem 1rem; border-radius: 6px; cursor: pointer; }
    button:disabled { background: #9ca3af; cursor: not-allowed; }
    .status { margin-top: 0.9rem; font-size: 0.9rem; color: #059669; }
  `],
})
export class TemplateFormComponent {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/students';

  model = { studentName: '', department: '', email: '', marks: 0 };
  submitting = false;
  statusMessage = '';

  onSubmit(form: NgForm): void {
    if (form.invalid) return;
    this.submitting = true;
    this.statusMessage = '';

    this.http.post(this.apiUrl, this.model).subscribe({
      next: () => {
        this.submitting = false;
        this.statusMessage = 'Student registered via Template-Driven Form!';
        form.resetForm({ marks: 0 });
      },
      error: (err) => {
        this.submitting = false;
        this.statusMessage = `Submission failed (${err.status || 'Backend Offline'}). Ensure Spring Boot is running on 8080.`;
      },
    });
  }
}
