import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="login-wrapper">
      <div class="glass-panel login-card fade-in">
        <div class="logo-container">
          <svg class="logo-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <h2>Nutri<span>Coach</span></h2>
          <p class="subtitle">Panel de Administración</p>
        </div>

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div class="form-group">
            <label for="email">Correo Electrónico</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              [(ngModel)]="email" 
              #emailInput="ngModel"
              required 
              email
              class="glass-input" 
              placeholder="admin@nutricoach.com" />
            <div *ngIf="emailInput.invalid && emailInput.touched" class="error-msg">
              Por favor introduce un correo válido.
            </div>
          </div>

          <div class="form-group">
            <label for="password">Contraseña</label>
            <input 
              type="password" 
              id="password" 
              name="password"
              [(ngModel)]="password" 
              #passwordInput="ngModel"
              required 
              class="glass-input" 
              placeholder="••••••••" />
            <div *ngIf="passwordInput.invalid && passwordInput.touched" class="error-msg">
              La contraseña es obligatoria.
            </div>
          </div>

          <div *ngIf="errorMessage()" class="alert alert-danger fade-in">
            {{ errorMessage() }}
          </div>

          <button 
            type="submit" 
            [disabled]="loginForm.invalid || isLoading()" 
            class="btn btn-primary login-btn">
            <span *ngIf="isLoading()" class="spinner"></span>
            {{ isLoading() ? 'Autenticando...' : 'Iniciar Sesión' }}
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      background: radial-gradient(circle at top right, rgba(16, 185, 129, 0.1), transparent),
                  radial-gradient(circle at bottom left, rgba(59, 130, 246, 0.08), transparent),
                  #070a13;
      padding: 20px;
    }

    .login-card {
      width: 100%;
      max-width: 420px;
      padding: 40px;
      border-radius: 24px;
    }

    .logo-container {
      text-align: center;
      margin-bottom: 35px;
    }

    .logo-icon {
      width: 50px;
      height: 50px;
      color: var(--primary);
      margin-bottom: 12px;
      filter: drop-shadow(0 0 10px rgba(16, 185, 129, 0.5));
    }

    h2 {
      font-size: 28px;
      font-weight: 700;
      letter-spacing: -0.5px;
    }

    h2 span {
      color: var(--primary);
    }

    .subtitle {
      color: var(--text-secondary);
      font-size: 14px;
      margin-top: 4px;
      font-weight: 400;
    }

    .form-group {
      margin-bottom: 24px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    label {
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
    }

    .error-msg {
      color: var(--danger);
      font-size: 12px;
      margin-top: 4px;
    }

    .alert {
      padding: 12px 16px;
      border-radius: 8px;
      font-size: 13px;
      margin-bottom: 24px;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      color: #fca5a5;
    }

    .login-btn {
      width: 100%;
      margin-top: 10px;
      display: flex;
      justify-content: center;
      gap: 10px;
    }

    .login-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      box-shadow: none !important;
    }

    .spinner {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: #fff;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  
  readonly isLoading = signal<boolean>(false);
  readonly errorMessage = signal<string>('');

  onSubmit(): void {
    if (!this.email || !this.password) return;

    this.isLoading.set(true);
    this.errorMessage.set('');

    this.authService.login(this.email, this.password).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isLoading.set(false);
        this.errorMessage.set(err.error?.error || err.message || 'Error al iniciar sesión.');
      }
    });
  }
}
