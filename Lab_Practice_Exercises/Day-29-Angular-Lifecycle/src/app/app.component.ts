import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LifecycleDemoComponent } from './components/lifecycle-demo/lifecycle-demo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, LifecycleDemoComponent],
  template: `
    <div class="container">
      <header class="banner">
        <h1>Day 29 - Angular Component Lifecycle Hooks</h1>
        <p>All 8 lifecycle hooks with console.log() and on-screen event log viewer</p>
      </header>

      <section class="controls card">
        <div class="inputs">
          <label>
            Student Name (&#64;Input):
            <input type="text" [(ngModel)]="studentName" />
          </label>
          <label>
            Marks (&#64;Input):
            <input type="number" [(ngModel)]="marks" />
          </label>
        </div>

        <div class="buttons">
          <button (click)="isMounted = !isMounted">
            {{ isMounted ? 'Destroy Component (ngOnDestroy)' : 'Mount Component (ngOnInit)' }}
          </button>
          <button class="secondary" (click)="clearLogs()">Clear Log Viewer</button>
        </div>
      </section>

      <div class="grid">
        <div>
          @if (isMounted) {
            <app-lifecycle-demo
              [studentName]="studentName"
              [marks]="marks"
              (lifecycleEvent)="onLifecycleEvent($event)">
              <p><strong>Projected Content:</strong> Passed from AppComponent via &lt;ng-content&gt;.</p>
            </app-lifecycle-demo>
          } @else {
            <div class="card unmounted">
              Component is unmounted. Click "Mount Component" to recreate it and trigger ngOnInit().
            </div>
          }
        </div>

        <section class="card log-viewer">
          <h3>Lifecycle Log Viewer ({{ logs.length }})</h3>
          <div class="log-box">
            @for (entry of logs; track $index) {
              <div class="log-line">{{ entry }}</div>
            }
          </div>
        </section>
      </div>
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
    .card {
      background: #fff;
      padding: 1.25rem;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      margin-bottom: 1.25rem;
    }
    .controls { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem; }
    .inputs { display: flex; gap: 1rem; flex-wrap: wrap; }
    label { display: flex; flex-direction: column; font-size: 0.9rem; gap: 0.25rem; }
    input { padding: 0.45rem 0.6rem; border: 1px solid #d1d5db; border-radius: 6px; }
    .buttons { display: flex; gap: 0.75rem; }
    button {
      background: #2563eb;
      color: #fff;
      border: none;
      padding: 0.55rem 0.95rem;
      border-radius: 6px;
      cursor: pointer;
    }
    button.secondary { background: #4b5563; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
    .log-box {
      max-height: 360px;
      overflow-y: auto;
      background: #111827;
      color: #e5e7eb;
      font-family: Consolas, monospace;
      font-size: 0.82rem;
      padding: 0.75rem;
      border-radius: 8px;
    }
    .log-line { padding: 0.2rem 0; border-bottom: 1px solid #1f2937; }
    .unmounted { color: #991b1b; background: #fef2f2; }
  `],
})
export class AppComponent {
  studentName = 'Basava Sai Teja';
  marks = 94;
  isMounted = true;
  logs: string[] = [];

  onLifecycleEvent(message: string): void {
    this.logs = [message, ...this.logs].slice(0, 60);
  }

  clearLogs(): void {
    this.logs = [];
  }
}
