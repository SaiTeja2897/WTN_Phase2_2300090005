import { Component } from '@angular/core';
import { ParentComponent } from './components/parent/parent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  template: `
    <div class="container">
      <header class="banner">
        <h1>Day 28 - Nested Components &amp; &#64;Input / &#64;Output</h1>
        <p>ParentComponent, ChildComponent, and reusable StudentCardComponent</p>
      </header>
      <app-parent></app-parent>
    </div>
  `,
  styles: [`
    .container { max-width: 1080px; margin: 0 auto; }
    .banner {
      background: #1e3a8a;
      color: #fff;
      padding: 1.25rem 1.5rem;
      border-radius: 10px;
      margin-bottom: 1.5rem;
    }
    .banner h1 { margin: 0 0 0.25rem; font-size: 1.45rem; }
    .banner p { margin: 0; opacity: 0.9; }
  `],
})
export class AppComponent {}
