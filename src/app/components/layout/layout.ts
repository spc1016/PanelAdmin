import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-container">
      <!-- SIDEBAR -->
      <aside class="sidebar glass-panel">
        <div class="brand">
          <svg class="brand-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <h2>Nutri<span>Coach</span></h2>
        </div>

        <nav class="nav-menu">
          <a routerLink="/dashboard" routerLinkActive="active-link" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="9" rx="1" />
              <rect x="14" y="3" width="7" height="5" rx="1" />
              <rect x="14" y="12" width="7" height="9" rx="1" />
              <rect x="3" y="16" width="7" height="5" rx="1" />
            </svg>
            <span>Dashboard</span>
          </a>

          <a routerLink="/clients" routerLinkActive="active-link" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Clientes</span>
          </a>

          <a routerLink="/admins" routerLinkActive="active-link" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Admins</span>
          </a>

          <a routerLink="/catalog" routerLinkActive="active-link" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span>Catálogos</span>
          </a>

          <a routerLink="/community" routerLinkActive="active-link" class="nav-item">
            <svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
            </svg>
            <span>Comunidad</span>
          </a>
        </nav>

        <div class="user-panel">
          <div class="user-info">
            <div class="avatar">A</div>
            <div class="details">
              <p class="name">Administrador</p>
              <p class="email" [title]="adminEmail()">{{ adminEmail() }}</p>
            </div>
          </div>
          <button (click)="logout()" class="btn btn-outline logout-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="logout-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      <!-- MAIN CONTENT -->
      <main class="main-content">
        <header class="top-nav glass-panel">
          <div class="breadcrumbs">
            <h1>Panel Administrativo</h1>
          </div>
          <div class="system-time">
            <span class="badge badge-emerald">Servidor Conectado</span>
          </div>
        </header>

        <div class="view-container">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .admin-container {
      display: flex;
      min-height: 100vh;
      background-color: var(--bg-primary);
    }

    .sidebar {
      position: fixed;
      top: 20px;
      left: 20px;
      bottom: 20px;
      width: 280px;
      display: flex;
      flex-direction: column;
      padding: 30px 20px;
      z-index: 100;
      border-radius: 24px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 40px;
      padding-left: 10px;
    }

    .brand-icon {
      width: 32px;
      height: 32px;
      color: var(--primary);
      filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.4));
    }

    .brand h2 {
      font-size: 22px;
      font-weight: 700;
      letter-spacing: -0.5px;
    }

    .brand h2 span {
      color: var(--primary);
    }

    .nav-menu {
      display: flex;
      flex-direction: column;
      gap: 8px;
      flex-grow: 1;
    }

    .nav-item {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 18px;
      color: var(--text-secondary);
      text-decoration: none;
      border-radius: 12px;
      font-weight: 500;
      font-size: 15px;
      transition: all var(--transition-fast);
    }

    .nav-item:hover {
      color: var(--text-primary);
      background-color: rgba(255, 255, 255, 0.04);
      padding-left: 24px;
    }

    .nav-icon {
      width: 20px;
      height: 20px;
      transition: color var(--transition-fast);
    }

    .active-link {
      background-color: var(--primary-glow) !important;
      color: var(--primary) !important;
      border: 1px solid rgba(16, 185, 129, 0.15);
    }

    .active-link .nav-icon {
      color: var(--primary);
    }

    .user-panel {
      border-top: 1px solid var(--glass-border);
      padding-top: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .avatar {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--primary), var(--secondary));
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
      color: #fff;
    }

    .details {
      display: flex;
      flex-direction: column;
      max-width: 170px;
    }

    .details .name {
      font-size: 14px;
      font-weight: 600;
    }

    .details .email {
      font-size: 12px;
      color: var(--text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .logout-btn {
      width: 100%;
      font-size: 13px;
      padding: 10px;
    }

    .logout-icon {
      width: 16px;
      height: 16px;
    }

    .main-content {
      flex-grow: 1;
      margin-left: 320px;
      padding: 20px 40px 40px 20px;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .top-nav {
      height: 70px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 30px;
      border-radius: 20px;
    }

    .top-nav h1 {
      font-size: 18px;
      font-weight: 600;
    }

    .view-container {
      flex-grow: 1;
    }
  `]
})
export class AdminLayoutComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  adminEmail(): string {
    return this.authService.getEmail() || 'admin@nutricoach.com';
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
