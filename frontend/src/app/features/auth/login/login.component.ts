import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-wrapper">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-logo">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
            </svg>
          </div>
          <h2>Welcome Back</h2>
          <p>Log in to track and manage your job applications</p>
        </div>

        <div *ngIf="errorMessage" class="alert alert-error">
          {{ errorMessage }}
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email">Email Address</label>
            <input
              id="email"
              type="email"
              formControlName="email"
              placeholder="alex@example.com"
              class="form-control"
              [class.is-invalid]="isFieldInvalid('email')"
            />
            <div *ngIf="isFieldInvalid('email')" class="form-error">
              Valid email is required
            </div>
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              type="password"
              formControlName="password"
              placeholder="••••••••"
              class="form-control"
              [class.is-invalid]="isFieldInvalid('password')"
            />
            <div *ngIf="isFieldInvalid('password')" class="form-error">
              Password is required
            </div>
          </div>

          <button type="submit" [disabled]="loginForm.invalid || isLoading" class="btn btn-primary btn-block">
            <span *ngIf="!isLoading">Log In</span>
            <span *ngIf="isLoading" class="spinner">Processing...</span>
          </button>
        </form>

        <div class="auth-footer">
          <p>Don't have an account? <a routerLink="/register">Register here</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #F8FAFC;
      font-family: 'Inter', sans-serif;
      padding: 1rem;
    }
    
    .auth-card {
      background-color: #FFFFFF;
      width: 100%;
      max-width: 400px;
      padding: 2.5rem 2rem;
      border-radius: 8px;
      border: 1px solid #E2E8F0;
      box-sizing: border-box;
    }

    .auth-header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .auth-logo {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: #2563EB;
      margin-bottom: 1rem;
    }

    .auth-header h2 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
      color: #111827;
      margin-bottom: 0.5rem;
    }

    .auth-header p {
      margin: 0;
      font-size: 14px;
      color: #64748B;
    }

    .alert-error {
      background-color: #FEE2E2;
      color: #DC2626;
      padding: 0.75rem 1rem;
      border-radius: 6px;
      font-size: 14px;
      margin-bottom: 1.5rem;
      border: 1px solid #F87171;
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    label {
      display: block;
      font-size: 14px;
      font-weight: 500;
      color: #111827;
      margin-bottom: 0.5rem;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem 1rem;
      font-size: 14px;
      color: #111827;
      background-color: #FFFFFF;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      box-sizing: border-box;
      transition: border-color 0.15s ease-in-out;
    }

    .form-control:focus {
      outline: none;
      border-color: #2563EB;
    }

    .form-control.is-invalid {
      border-color: #DC2626;
    }

    .form-error {
      font-size: 12px;
      color: #DC2626;
      margin-top: 0.25rem;
    }

    .btn {
      display: inline-flex;
      justify-content: center;
      align-items: center;
      padding: 0.75rem 1.5rem;
      font-size: 14px;
      font-weight: 500;
      border-radius: 6px;
      border: none;
      cursor: pointer;
      transition: background-color 0.15s ease-in-out;
    }

    .btn-block {
      width: 100%;
    }

    .btn-primary {
      background-color: #2563EB;
      color: #FFFFFF;
    }

    .btn-primary:hover:not(:disabled) {
      background-color: #1D4ED8;
    }

    .btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    .auth-footer {
      margin-top: 2rem;
      text-align: center;
      font-size: 14px;
      color: #64748B;
    }

    .auth-footer a {
      color: #2563EB;
      text-decoration: none;
      font-weight: 500;
    }

    .auth-footer a:hover {
      text-decoration: underline;
    }
  `]
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.loginForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Invalid email or password';
      },
    });
  }
}
