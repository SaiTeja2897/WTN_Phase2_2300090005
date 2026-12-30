import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="nav-inner">
        <span class="brand">Student Portal</span>
        <div class="links">
          <a routerLink="/home" routerLinkActive="active">Home</a>
          <a routerLink="/students" routerLinkActive="active">Students</a>
          <a routerLink="/add-student" routerLinkActive="active">Add Student</a>
        </div>
      </div>
    </nav>
    <main class="main-container">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .navbar { background: #1e3a8a; color: #fff; padding: 0.85rem 1.5rem; }
    .nav-inner { max-width: 1080px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; }
    .brand { font-weight: 700; font-size: 1.2rem; }
    .links { display: flex; gap: 1rem; }
    .links a {
      color: #dbeafe;
      text-decoration: none;
      padding: 0.35rem 0.75rem;
      border-radius: 6px;
    }
    .links a.active, .links a:hover { background: #2563eb; color: #fff; }
    .main-container { max-width: 1080px; margin: 1.5rem auto; padding: 0 1rem; }
  `],
})
export class AppComponent {}
