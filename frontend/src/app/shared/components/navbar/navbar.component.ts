import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header class="navbar-header">
      <div class="navbar-container">
        <a routerLink="/dashboard" class="brand-logo">
          <div class="logo-icon">💼</div>
          <span class="brand-text">Job<span class="highlight">Tracker</span></span>
        </a>

        <div class="navbar-actions" *ngIf="authService.currentUser() as user">
          <span class="user-greeting">Welcome, <strong>{{ user.name }}</strong></span>
          <a routerLink="/applications/new" class="btn btn-primary btn-sm">
            <span class="icon">+</span> Add Application
          </a>
          <button (click)="logout()" class="btn btn-outline btn-sm">Logout</button>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .navbar-header {
      background: rgba(15, 23, 42, 0.85);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }
    .navbar-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0.85rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .brand-logo {
      display: flex;
      align-items: center;
      gap: 0.6rem;
      text-decoration: none;
      font-weight: 700;
      font-size: 1.25rem;
      color: #f8fafc;
    }
    .logo-icon {
      font-size: 1.4rem;
      background: linear-gradient(135deg, #3b82f6, #8b5cf6);
      width: 36px;
      height: 36px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
    }
    .highlight {
      color: #38bdf8;
    }
    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .user-greeting {
      color: #94a3b8;
      font-size: 0.9rem;
    }
    .user-greeting strong {
      color: #f1f5f9;
    }
    @media (max-width: 640px) {
      .user-greeting {
        display: none;
      }
      .navbar-container {
        padding: 0.75rem 1rem;
      }
    }
  `]
})
export class NavbarComponent {
  constructor(public authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}
