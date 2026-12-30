import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Student } from '../../models/student.model';
import { StudentApiService } from '../../services/student-api.service';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <a routerLink="/students" class="back-link">&larr; Back to Students</a>

      @if (loading) {
        <p>Loading student details...</p>
      } @else if (errorMessage) {
        <div class="error">{{ errorMessage }}</div>
      } @else if (student) {
        <h2>{{ student.studentName }}</h2>
        <p><strong>ID:</strong> {{ student.studentId }}</p>
        <p><strong>Department:</strong> {{ student.department }}</p>
        <p><strong>Email:</strong> {{ student.email }}</p>
        <p><strong>Marks:</strong> {{ student.marks }} / 100</p>
      }
    </section>
  `,
  styles: [`
    .card { background: #fff; padding: 1.5rem; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    .back-link { display: inline-block; margin-bottom: 1rem; color: #2563eb; text-decoration: none; }
    h2 { color: #1e3a8a; margin-top: 0; }
    .error { background: #fef2f2; color: #991b1b; padding: 0.75rem 1rem; border-radius: 6px; }
  `],
})
export class StudentDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly studentApi = inject(StudentApiService);

  student: Student | null = null;
  loading = false;
  errorMessage = '';

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.errorMessage = 'Invalid student ID.';
      return;
    }

    this.loading = true;
    this.studentApi.getStudentById(id).subscribe({
      next: (data) => {
        this.student = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = `Unable to load student #${id} (${err.status || 'Network Error'}).`;
        this.loading = false;
      },
    });
  }
}
