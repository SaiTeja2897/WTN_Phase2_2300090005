import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <section class="card">
      <h2>Welcome to Angular Overview &amp; CLI</h2>
      <p>
        This standalone Angular application demonstrates the standard CLI workspace structure
        with Header, Footer, Home, and Student components.
      </p>
      <ul>
        <li><strong>Standalone Architecture:</strong> Uses <code>bootstrapApplication</code> in <code>main.ts</code>.</li>
        <li><strong>Routing:</strong> Configured in <code>app.routes.ts</code>.</li>
        <li><strong>Components:</strong> Generated and organized under <code>src/app/components/</code>.</li>
      </ul>
    </section>
  `,
  styles: [`
    .card {
      background: #ffffff;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    h2 { color: #1e3a8a; margin-bottom: 0.75rem; }
    ul { margin-top: 1rem; padding-left: 1.25rem; }
    li { margin-bottom: 0.4rem; }
  `],
})
export class HomeComponent {}
