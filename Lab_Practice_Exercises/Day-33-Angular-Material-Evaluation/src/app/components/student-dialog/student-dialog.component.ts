import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Student #' + data.studentId : 'Add New Student' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form" class="dialog-form">
        <mat-form-field appearance="outline">
          <mat-label>Student Name</mat-label>
          <input matInput formControlName="studentName" />
          @if (form.controls.studentName.invalid && form.controls.studentName.touched) {
            <mat-error>Name is required (min 3 characters)</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Department</mat-label>
          <input matInput formControlName="department" />
          @if (form.controls.department.invalid && form.controls.department.touched) {
            <mat-error>Department is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Email</mat-label>
          <input matInput type="email" formControlName="email" />
          @if (form.controls.email.invalid && form.controls.email.touched) {
            <mat-error>Valid email is required</mat-error>
          }
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Marks (0 - 100)</mat-label>
          <input matInput type="number" formControlName="marks" />
          @if (form.controls.marks.invalid && form.controls.marks.touched) {
            <mat-error>Marks must be between 0 and 100</mat-error>
          }
        </mat-form-field>
      </form>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="dialogRef.close()">Cancel</button>
      <button mat-flat-button color="primary" [disabled]="form.invalid" (click)="save()">
        {{ data ? 'Update' : 'Create' }}
      </button>
    </mat-dialog-actions>
  `,
  styles: [`
    .dialog-form {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      min-width: 360px;
      padding-top: 0.5rem;
    }
  `],
})
export class StudentDialogComponent {
  private readonly fb = inject(FormBuilder);

  form = this.fb.group({
    studentName: ['', [Validators.required, Validators.minLength(3)]],
    department: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    marks: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
  });

  constructor(
    public dialogRef: MatDialogRef<StudentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Student | null
  ) {
    if (data) {
      this.form.patchValue(data);
    }
  }

  save(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value as Student);
  }
}
