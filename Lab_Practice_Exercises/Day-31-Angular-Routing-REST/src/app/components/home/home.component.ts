import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1>Welcome to Student Management (Routing &amp; REST)</h1>
      <p>
        This Angular application connects to the Spring Boot REST API at
        <code>http://localhost:8080/students</code> using <code>HttpClient</code>.
      </p>
      <div class="actions">
        <a routerLink="/students" class="btn">View All Students</a>
        <a routerLink="/add-student" class="btn secondary">Add New Student</a>
      </div>
    </section>
  `,
  styles: [`
    .card { background: #fff; padding: 1.5rem; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
    h1 { color: #1e3a8a; margin-top: 0; }
    .actions { display: flex; gap: 1rem; margin-top: 1.25rem; }
    .btn {
      background: #2563eb; color: #fff; padding: 0.6rem 1rem; border-radius: 6px; text-decoration: none;
    }
    .btn.secondary { background: #059669; }
  `],
})
export class HomeComponent {}
