import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <p>&copy; {{ year }} Student Management App | Built with Angular CLI by Basava Sai Teja</p>
    </footer>
  `,
  styles: [`
    .footer {
      background: #111827;
      color: #9ca3af;
      text-align: center;
      padding: 1rem;
      font-size: 0.9rem;
    }
  `],
})
export class FooterComponent {
  year = new Date().getFullYear();
}
