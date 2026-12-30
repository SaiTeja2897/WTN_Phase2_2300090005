import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="card">
      <h2>Student Data Binding Lab</h2>

      <!-- 1. Interpolation -->
      <div class="block">
        <h3>1. Interpolation (<span ngNonBindable>{{ }}</span>)</h3>
        <p><strong>Student:</strong> {{ studentName }} ({{ department }})</p>
        <p><strong>Current Marks:</strong> {{ marks }} / 100</p>
      </div>

      <!-- 2. Property Binding -->
      <div class="block">
        <h3>2. Property Binding ([src], [disabled])</h3>
        <div class="avatar-row">
          <img [src]="avatarUrl" [alt]="studentName" class="avatar" />
          <button [disabled]="isLocked" (click)="awardBonus()">
            {{ isLocked ? 'Bonus Locked (Max 100)' : 'Add +5 Bonus Marks' }}
          </button>
        </div>
      </div>

      <!-- 3. Event Binding -->
      <div class="block">
        <h3>3. Event Binding ((click))</h3>
        <div class="btn-group">
          <button (click)="resetMarks()">Reset Marks</button>
          <button class="secondary" (click)="toggleLock()">
            {{ isLocked ? 'Unlock Marks' : 'Lock Marks' }}
          </button>
        </div>
        <p class="status">{{ actionMessage }}</p>
      </div>

      <!-- 4. Two-Way Binding -->
      <div class="block">
        <h3>4. Two-Way Binding ([(ngModel)])</h3>
        <label>
          Student Name:
          <input type="text" [(ngModel)]="studentName" placeholder="Enter student name" />
        </label>
        <label>
          Department:
          <input type="text" [(ngModel)]="department" placeholder="Enter department" />
        </label>
        <label>
          Marks:
          <input type="number" [(ngModel)]="marks" min="0" max="100" />
        </label>
      </div>
    </section>
  `,
  styles: [`
    .card {
      background: #fff;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    h2 { color: #1e40af; margin-top: 0; }
    h3 { font-size: 1rem; color: #374151; margin-bottom: 0.5rem; }
    .block {
      border-top: 1px solid #e5e7eb;
      padding-top: 0.9rem;
      margin-top: 0.9rem;
    }
    .avatar-row { display: flex; align-items: center; gap: 1rem; }
    .avatar { width: 56px; height: 56px; border-radius: 50%; border: 2px solid #2563eb; }
    .btn-group { display: flex; gap: 0.75rem; }
    button {
      background: #2563eb;
      color: #fff;
      border: none;
      padding: 0.5rem 0.9rem;
      border-radius: 6px;
      cursor: pointer;
    }
    button.secondary { background: #4b5563; }
    button:disabled { background: #9ca3af; cursor: not-allowed; }
    label { display: block; margin-bottom: 0.6rem; font-size: 0.9rem; }
    input {
      width: 100%;
      padding: 0.45rem 0.6rem;
      margin-top: 0.2rem;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      box-sizing: border-box;
    }
    .status { font-size: 0.85rem; color: #059669; margin-top: 0.5rem; }
  `],
})
export class StudentComponent {
  studentName = 'Basava Sai Teja';
  department = 'CSE';
  marks = 85;
  isLocked = false;
  actionMessage = 'Ready for updates.';
  avatarUrl = 'https://api.dicebear.com/9.x/initials/svg?seed=BST';

  awardBonus(): void {
    this.marks = Math.min(100, this.marks + 5);
    if (this.marks >= 100) {
      this.isLocked = true;
    }
    this.actionMessage = `Awarded +5 bonus marks! New score: ${this.marks}`;
  }

  resetMarks(): void {
    this.marks = 75;
    this.isLocked = false;
    this.actionMessage = 'Marks reset to 75.';
  }

  toggleLock(): void {
    this.isLocked = !this.isLocked;
    this.actionMessage = this.isLocked ? 'Marks editing locked.' : 'Marks editing unlocked.';
  }
}
