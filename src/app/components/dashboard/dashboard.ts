import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="dashboard-wrapper fade-in">
      
      <!-- STATS GRID -->
      <div class="stats-grid">
        <!-- CLIENTS -->
        <div class="glass-panel stats-card glass-panel-interactive">
          <div class="card-icon-wrapper client-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div class="card-content">
            <p class="stat-label">Clientes Registrados</p>
            <h3 class="stat-value">{{ clientCount() }}</h3>
            <p class="stat-desc">Usuarios activos en la app móvil</p>
          </div>
        </div>

        <!-- ADMINS -->
        <div class="glass-panel stats-card glass-panel-interactive">
          <div class="card-icon-wrapper admin-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div class="card-content">
            <p class="stat-label">Administradores</p>
            <h3 class="stat-value">{{ adminCount() }}</h3>
            <p class="stat-desc">Coaches y gestores del sistema</p>
          </div>
        </div>

        <!-- FOODS -->
        <div class="glass-panel stats-card glass-panel-interactive">
          <div class="card-icon-wrapper food-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" />
            </svg>
          </div>
          <div class="card-content">
            <p class="stat-label">Catálogo de Alimentos</p>
            <h3 class="stat-value">{{ foodCount() }}</h3>
            <p class="stat-desc">Alimentos cargados en la base maestra</p>
          </div>
        </div>

        <!-- EXERCISES -->
        <div class="glass-panel stats-card glass-panel-interactive">
          <div class="card-icon-wrapper exercise-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="card-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div class="card-content">
            <p class="stat-label">Catálogo de Ejercicios</p>
            <h3 class="stat-value">{{ exerciseCount() }}</h3>
            <p class="stat-desc">Ejercicios para rutinas disponibles</p>
          </div>
        </div>
      </div>

      <!-- MAIN ROW -->
      <div class="main-grid">
        <!-- SYSTEM PERFORMANCE & GRAPHICS -->
        <div class="glass-panel main-chart-card">
          <div class="card-header">
            <h4>Análisis de Objetivos de Clientes</h4>
            <span class="badge badge-emerald">En Vivo</span>
          </div>
          
          <div class="chart-content">
            <!-- Dynamic HSL Ring Progress bar -->
            <div class="rings-container">
              <div class="ring-wrapper">
                <svg viewBox="0 0 36 36" class="circular-chart emerald">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle" [attr.stroke-dasharray]="objLossPercent() + ', 100'" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <text x="18" y="20.35" class="percentage">{{ objLossPercent() }}%</text>
                </svg>
                <span class="ring-label">Pérdida de Peso</span>
              </div>

              <div class="ring-wrapper">
                <svg viewBox="0 0 36 36" class="circular-chart blue">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle" [attr.stroke-dasharray]="objGainPercent() + ', 100'" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <text x="18" y="20.35" class="percentage">{{ objGainPercent() }}%</text>
                </svg>
                <span class="ring-label">Ganar Músculo</span>
              </div>

              <div class="ring-wrapper">
                <svg viewBox="0 0 36 36" class="circular-chart warning">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle" [attr.stroke-dasharray]="objMaintainPercent() + ', 100'" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <text x="18" y="20.35" class="percentage">{{ objMaintainPercent() }}%</text>
                </svg>
                <span class="ring-label">Mantenerse</span>
              </div>
            </div>
            
            <div class="chart-summary">
              <p>Mapeo dinámico basado en las metas declaradas por los clientes activos en sus perfiles.</p>
            </div>
          </div>
        </div>

        <!-- RECENT COMMUNITY ACTIVITY -->
        <div class="glass-panel community-feed-card">
          <div class="card-header">
            <h4>Actividad de la Comunidad</h4>
            <a routerLink="/community" class="feed-link">Moderar Feed</a>
          </div>

          <div class="feed-content">
            <div *ngIf="loadingPosts()" class="loading-state">
              <span class="spinner"></span>
              <p>Cargando publicaciones recientes...</p>
            </div>

            <div *ngIf="!loadingPosts() && posts().length === 0" class="empty-state">
              <p>No hay publicaciones activas en la comunidad.</p>
            </div>

            <div *ngIf="!loadingPosts() && posts().length > 0" class="posts-list">
              <div *ngFor="let post of posts()" class="post-item glass-panel">
                <div class="post-meta">
                  <span class="post-author">{{ post.autor_nombre }}</span>
                  <span class="post-date">{{ formatDate(post.fecha_creacion) }}</span>
                </div>
                <p class="post-text">{{ post.texto }}</p>
                <div class="post-stats">
                  <span class="post-stat-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="post-stat-icon red-fill">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    {{ post.likes }} Likes
                  </span>
                  <span class="post-stat-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="post-stat-icon">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    {{ post.comentarios?.length || 0 }} Comentarios
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .dashboard-wrapper {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 20px;
    }

    .stats-card {
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 20px;
      border-radius: 20px;
    }

    .card-icon-wrapper {
      width: 54px;
      height: 54px;
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .client-icon {
      background-color: var(--primary-glow);
      color: var(--primary);
    }

    .admin-icon {
      background-color: var(--secondary-glow);
      color: var(--secondary);
    }

    .food-icon {
      background-color: rgba(245, 158, 11, 0.12);
      color: var(--warning);
    }

    .exercise-icon {
      background-color: rgba(239, 68, 68, 0.12);
      color: var(--danger);
    }

    .card-icon {
      width: 26px;
      height: 26px;
    }

    .card-content {
      display: flex;
      flex-direction: column;
    }

    .stat-label {
      font-size: 13px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .stat-value {
      font-size: 28px;
      font-weight: 700;
      line-height: 1.2;
      margin: 4px 0;
    }

    .stat-desc {
      font-size: 11px;
      color: var(--text-muted);
    }

    .main-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }

    @media (max-width: 1024px) {
      .main-grid {
        grid-template-columns: 1fr;
      }
    }

    .main-chart-card, .community-feed-card {
      padding: 30px;
      border-radius: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      min-height: 400px;
    }

    .card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--glass-border);
      padding-bottom: 16px;
    }

    .card-header h4 {
      font-size: 16px;
      font-weight: 600;
    }

    .feed-link {
      font-size: 13px;
      color: var(--primary);
      text-decoration: none;
      font-weight: 500;
      transition: color var(--transition-fast);
    }

    .feed-link:hover {
      color: var(--primary-hover);
    }

    /* RINGS CSS PIE CHART */
    .rings-container {
      display: flex;
      justify-content: space-around;
      gap: 15px;
      margin-top: 30px;
      flex-wrap: wrap;
    }

    .ring-wrapper {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .circular-chart {
      display: block;
      margin: 10px auto;
      max-width: 100px;
      max-height: 100px;
    }

    .circle-bg {
      fill: none;
      stroke: var(--bg-tertiary);
      stroke-width: 2.8;
    }

    .circle {
      fill: none;
      stroke-width: 2.8;
      stroke-linecap: round;
      animation: progress 1s ease-out forwards;
    }

    @keyframes progress {
      0% {
        stroke-dasharray: 0 100;
      }
    }

    .circular-chart.emerald .circle {
      stroke: var(--primary);
    }

    .circular-chart.blue .circle {
      stroke: var(--secondary);
    }

    .circular-chart.warning .circle {
      stroke: var(--warning);
    }

    .percentage {
      fill: #fff;
      font-size: 8px;
      text-anchor: middle;
      font-weight: 700;
    }

    .ring-label {
      font-size: 12px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .chart-summary {
      margin-top: 30px;
      text-align: center;
      font-size: 12px;
      color: var(--text-muted);
    }

    /* FEED POSTS */
    .feed-content {
      display: flex;
      flex-direction: column;
      height: 100%;
      overflow-y: auto;
      max-height: 380px;
      gap: 12px;
      padding-right: 4px;
    }

    .posts-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .post-item {
      padding: 16px;
      border-radius: 16px;
      background: rgba(255, 255, 255, 0.015);
      border-color: rgba(255, 255, 255, 0.04);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .post-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
    }

    .post-author {
      font-weight: 600;
      color: var(--text-primary);
    }

    .post-date {
      color: var(--text-muted);
    }

    .post-text {
      font-size: 13.5px;
      color: var(--text-secondary);
      line-height: 1.5;
    }

    .post-stats {
      display: flex;
      align-items: center;
      gap: 16px;
      font-size: 12px;
      color: var(--text-muted);
      border-top: 1px solid rgba(255, 255, 255, 0.03);
      padding-top: 8px;
    }

    .post-stat-item {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .post-stat-icon {
      width: 14px;
      height: 14px;
    }

    .red-fill {
      color: var(--danger);
    }

    .loading-state, .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 200px;
      color: var(--text-muted);
      gap: 12px;
    }

    .spinner {
      width: 24px;
      height: 24px;
      border: 3px solid rgba(255, 255, 255, 0.1);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class DashboardComponent implements OnInit {
  private readonly dataService = inject(DataService);

  readonly clientCount = signal<number>(0);
  readonly adminCount = signal<number>(0);
  readonly foodCount = signal<number>(0);
  readonly exerciseCount = signal<number>(0);

  readonly objLossPercent = signal<number>(0);
  readonly objGainPercent = signal<number>(0);
  readonly objMaintainPercent = signal<number>(0);

  readonly posts = signal<any[]>([]);
  readonly loadingPosts = signal<boolean>(true);

  ngOnInit(): void {
    this.loadStats();
    this.loadCommunityFeed();
  }

  loadStats(): void {
    // Live collection sizing from API
    this.dataService.getClients().subscribe({
      next: (clients) => {
        this.clientCount.set(clients.length);
        this.calculateGoalDistribution(clients);
      },
      error: () => {
        // Fallback or handle error
      }
    });

    this.dataService.getAdmins().subscribe({
      next: (admins) => this.adminCount.set(admins.length),
      error: () => {}
    });

    this.dataService.getFoods().subscribe({
      next: (foods) => this.foodCount.set(foods.length),
      error: () => {}
    });

    this.dataService.getExercises().subscribe({
      next: (exercises) => this.exerciseCount.set(exercises.length),
      error: () => {}
    });
  }

  calculateGoalDistribution(clients: any[]): void {
    if (!clients || clients.length === 0) return;
    
    let loss = 0;
    let gain = 0;
    let maintain = 0;

    clients.forEach(c => {
      const obj = c.objetivo?.toLowerCase() || '';
      if (obj.includes('perder') || obj.includes('bajar') || obj.includes('definir') || obj.includes('peso')) {
        loss++;
      } else if (obj.includes('ganar') || obj.includes('subir') || obj.includes('volumen') || obj.includes('musculo')) {
        gain++;
      } else {
        maintain++;
      }
    });

    const total = clients.length;
    this.objLossPercent.set(Math.round((loss / total) * 100));
    this.objGainPercent.set(Math.round((gain / total) * 100));
    this.objMaintainPercent.set(Math.round((maintain / total) * 100));
  }

  loadCommunityFeed(): void {
    this.loadingPosts.set(true);
    this.dataService.getPosts(3).subscribe({
      next: (posts) => {
        this.posts.set(posts);
        this.loadingPosts.set(false);
      },
      error: () => {
        this.loadingPosts.set(false);
      }
    });
  }

  formatDate(dateStr: string): string {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
    } catch {
      return dateStr;
    }
  }
}
