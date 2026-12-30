import { Component } from '@angular/core';
import { StudentComponent } from './components/student/student.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent],
  template: `
    <div class="container">
      <header class="banner">
        <h1>Day 30 - Angular Services &amp; Dependency Injection</h1>
        <p>Centralized StudentService (&#64;Injectable({{ "{ providedIn: 'root' }" }})) injected into StudentComponent</p>
      </header>
      <app-student></app-student>
    </div>
  `,
  styles: [`
    .container { max-width: 1120px; margin: 0 auto; }
    .banner {
      background: #1e3a8a;
      color: #fff;
      padding: 1.25rem 1.5rem;
      border-radius: 10px;
      margin-bottom: 1.25rem;
    }
    .banner h1 { margin: 0 0 0.25rem; font-size: 1.45rem; }
    .banner p { margin: 0; opacity: 0.9; }
  `],
})
export class AppComponent {}
