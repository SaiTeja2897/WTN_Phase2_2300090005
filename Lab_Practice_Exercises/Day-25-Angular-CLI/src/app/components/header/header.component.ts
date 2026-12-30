import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="header">
      <div class="container header-inner">
        <h1>{{ brandTitle }}</h1>
        <nav>
          <a routerLink="/home" routerLinkActive="active">Home</a>
          <a routerLink="/students" routerLinkActive="active">Students</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .header {
      background: #1e3a8a;
      color: #ffffff;
      padding: 0.75rem 0;
    }
    .header-inner {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 0;
      padding-bottom: 0;
    }
    h1 { font-size: 1.25rem; }
    nav { display: flex; gap: 1rem; }
    nav a {
      color: #dbeafe;
      text-decoration: none;
      font-weight: 500;
      padding: 0.35rem 0.75rem;
      border-radius: 6px;
    }
    nav a.active, nav a:hover {
      background: #2563eb;
      color: #ffffff;
    }
  `],
})
export class HeaderComponent {
  brandTitle = 'Wipro TalentNext - Angular CLI';
}
