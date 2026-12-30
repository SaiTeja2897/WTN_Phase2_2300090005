import { Component } from '@angular/core';
import { StudentComponent } from './components/student/student.component';
import { StudentProfileComponent } from './components/student-profile/student-profile.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentComponent, StudentProfileComponent],
  template: `
    <div class="wrapper">
      <header class="banner">
        <h1>{{ pageTitle }}</h1>
        <p>Demonstrating Interpolation, Property Binding, Event Binding, and Two-Way Binding</p>
      </header>

      <div class="grid">
        <app-student></app-student>
        <app-student-profile></app-student-profile>
      </div>
    </div>
  `,
  styles: [`
    .wrapper { max-width: 1100px; margin: 0 auto; }
    .banner {
      background: #1e40af;
      color: #fff;
      padding: 1.25rem 1.5rem;
      border-radius: 10px;
      margin-bottom: 1.5rem;
    }
    .banner h1 { margin: 0 0 0.25rem; font-size: 1.5rem; }
    .banner p { margin: 0; opacity: 0.9; }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
      gap: 1.5rem;
    }
  `],
})
export class AppComponent {
  pageTitle = 'Day 26 - Angular Components & Data Binding';
}
