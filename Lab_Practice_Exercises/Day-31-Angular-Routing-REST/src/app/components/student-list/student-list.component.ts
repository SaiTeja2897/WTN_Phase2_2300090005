import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <div class="header-row">
        <h2>Students Directory</h2>
        <button (click)="fetchStudents()">Refresh</button>
      </div>

      @if (loading) {
        <p class="info">Loading students from http://localhost:8080/students...</p>
      } @else if (errorMessage) {
        <div class="error">{{ errorMessage }}</div>
      } @else if (students.length === 0) {
        <p class="info">No students found.</p>
      } @else {
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Email</th>
              <th>Marks</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            @for (s of students; track s.studentId) {
              <tr>
                <td>{{ s.studentId }}</td>
                <td>{{ s.studentName }}</td>
                <td>{{ s.department }}</td>
                <td>{{ s.email }}</td>
                <td>{{ s.marks }}</td>
                <td class="actions">
                  <a [routerLink]="['/students', s.studentId]" class="view-btn">Details</a>
                  <button class="delete-btn" (click)="deleteStudent(s.studentId!)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </section>
  `,
  styles: [`
    .card { background: #fff; padding: 1.5rem; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .header-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    h2 { margin: 0; color: #1e3a8a; }
    button { background: #2563eb; color: #fff; border: none; padding: 0.45rem 0.85rem; border-radius: 6px; cursor: pointer; }
    .info { color: #4b5563; }
    .error { background: #fef2f2; color: #991b1b; padding: 0.75rem 1rem; border-radius: 6px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 0.7rem; border-bottom: 1px solid #e5e7eb; text-align: left; }
    th { background: #eff6ff; color: #1e3a8a; }
    .actions { display: flex; gap: 0.5rem; }
    .view-btn { background: #059669; color: #fff; padding: 0.3rem 0.65rem; border-radius: 5px; text-decoration: none; font-size: 0.85rem; }
    .delete-btn { background: #dc2626; padding: 0.3rem 0.65rem; font-size: 0.85rem; }
  `],
})
export class StudentListComponent implements OnInit {
  private readonly studentApi = inject(StudentApiService);

  students: Student[] = [];
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    this.fetchStudents();
  }

  fetchStudents(): void {
    this.loading = true;
    this.errorMessage = '';
    this.studentApi.getAllStudents().subscribe({
      next: (data) => {
        this.students = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = `Failed to load students (${err.status || 'Network Error'}). Ensure Spring Boot is running on port 8080.`;
        this.loading = false;
      },
    });
  }

  deleteStudent(id: number): void {
    this.studentApi.deleteStudent(id).subscribe({
      next: () => this.fetchStudents(),
      error: () => {
        this.errorMessage = `Failed to delete student #${id}.`;
      },
    });
  }
}
