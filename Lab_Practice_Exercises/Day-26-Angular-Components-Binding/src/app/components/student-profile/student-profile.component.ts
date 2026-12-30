import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-profile',
  standalone: true,
  imports: [FormsModule],
  template: `
    <section class="profile-card">
      <div class="profile-header">
        <img [src]="profile.avatarUrl" [alt]="profile.fullName" class="profile-avatar" />
        <div>
          <h2>{{ profile.fullName }}</h2>
          <p class="subtitle">{{ profile.rollNumber }} &bull; {{ profile.department }}</p>
          <span class="badge">{{ profile.isActive ? 'Active Student' : 'Inactive' }}</span>
        </div>
      </div>

      <div class="profile-details">
        <p><strong>Email:</strong> {{ profile.email }}</p>
        <p><strong>Phone:</strong> {{ profile.phone }}</p>
        <p><strong>CGPA:</strong> {{ profile.cgpa }}</p>
        <p><strong>Bio:</strong> {{ profile.bio }}</p>
      </div>

      <div class="edit-section">
        <h3>Quick Profile Editor (Two-Way Binding)</h3>
        <label>
          Full Name:
          <input type="text" [(ngModel)]="profile.fullName" />
        </label>
        <label>
          Email:
          <input type="email" [(ngModel)]="profile.email" />
        </label>
        <label>
          Bio:
          <textarea rows="2" [(ngModel)]="profile.bio"></textarea>
        </label>
        <button (click)="toggleStatus()">
          {{ profile.isActive ? 'Mark Inactive' : 'Mark Active' }}
        </button>
      </div>
    </section>
  `,
  styles: [`
    .profile-card {
      background: #fff;
      padding: 1.5rem;
      border-radius: 10px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
    }
    .profile-header { display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem; }
    .profile-avatar { width: 72px; height: 72px; border-radius: 50%; border: 3px solid #1e40af; }
    h2 { margin: 0; color: #111827; }
    .subtitle { margin: 0.2rem 0; color: #6b7280; font-size: 0.9rem; }
    .badge {
      display: inline-block;
      padding: 0.2rem 0.6rem;
      background: #dbeafe;
      color: #1e40af;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 600;
    }
    .profile-details {
      background: #f9fafb;
      padding: 0.9rem;
      border-radius: 8px;
      margin-bottom: 1rem;
    }
    .profile-details p { margin: 0.35rem 0; }
    .edit-section h3 { font-size: 1rem; color: #1e40af; margin-bottom: 0.6rem; }
    label { display: block; margin-bottom: 0.6rem; font-size: 0.9rem; }
    input, textarea {
      width: 100%;
      padding: 0.45rem 0.6rem;
      margin-top: 0.2rem;
      border: 1px solid #d1d5db;
      border-radius: 6px;
      box-sizing: border-box;
      font-family: inherit;
    }
    button {
      background: #059669;
      color: #fff;
      border: none;
      padding: 0.5rem 0.9rem;
      border-radius: 6px;
      cursor: pointer;
    }
  `],
})
export class StudentProfileComponent {
  profile = {
    rollNumber: 'WTN-2026-101',
    fullName: 'Ananya Sharma',
    department: 'Computer Science & Engineering',
    email: 'ananya.sharma@example.com',
    phone: '+91 98765 43210',
    cgpa: 9.2,
    isActive: true,
    bio: 'Full-stack Java and Angular enthusiast building cloud-native student apps.',
    avatarUrl: 'https://api.dicebear.com/9.x/initials/svg?seed=AS',
  };

  toggleStatus(): void {
    this.profile.isActive = !this.profile.isActive;
  }
}
