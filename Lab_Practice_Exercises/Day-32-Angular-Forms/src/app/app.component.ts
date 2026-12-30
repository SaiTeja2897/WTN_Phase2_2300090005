import { Component } from '@angular/core';
import { TemplateFormComponent } from './components/template-form/template-form.component';
import { ReactiveFormComponent } from './components/reactive-form/reactive-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TemplateFormComponent, ReactiveFormComponent],
  template: `
    <div class="container">
      <header class="banner">
        <h1>Day 32 - Angular Forms &amp; Validation</h1>
        <p>Template-Driven Forms vs. Reactive Forms with HttpClient REST Submission</p>
      </header>
      <div class="grid">
        <app-template-form></app-template-form>
        <app-reactive-form></app-reactive-form>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 1100px; margin: 0 auto; }
    .banner {
      background: #1e3a8a; color: #fff; padding: 1.25rem 1.5rem;
      border-radius: 10px; margin-bottom: 1.5rem;
    }
    .banner h1 { margin: 0 0 0.25rem; font-size: 1.45rem; }
    .banner p { margin: 0; opacity: 0.9; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 1.5rem; }
  `],
})
export class AppComponent {}
