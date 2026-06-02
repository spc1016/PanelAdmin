import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="clients-container fade-in">
      <div class="main-column">
        <div class="header-row">
          <h3>Directorio de Clientes</h3>
        </div>

        <div class="glass-panel table-card">
          <div *ngIf="loading()" class="loading-state">
            <span class="spinner"></span>
            <p>Cargando directorio de clientes...</p>
          </div>

          <div *ngIf="!loading() && clients().length === 0" class="empty-state">
            <p>No hay clientes registrados en la plataforma.</p>
          </div>

          <div *ngIf="!loading() && clients().length > 0" class="table-container">
            <table class="master-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Email</th>
                  <th>Objetivo</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr 
                  *ngFor="let client of clients()" 
                  [class.selected-row]="selectedClient() && selectedClient()._id === client._id"
                  (click)="selectClient(client)" 
                  class="client-row">
                  <td class="font-medium">{{ client.nombre }}</td>
                  <td>{{ client.email }}</td>
                  <td>
                    <span class="badge" [ngClass]="getGoalBadge(client.objetivo)">
                      {{ client.objetivo || 'Sin especificar' }}
                    </span>
                  </td>
                  <td>
                    <button (click)="deleteClient(client._id); $event.stopPropagation()" class="btn-action btn-delete" title="Eliminar cliente">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="action-icon">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- SIDE DETAIL COLUMN -->
      <div class="side-column">
        <div *ngIf="!selectedClient()" class="glass-panel no-selection-card fade-in">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="hint-icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
          </svg>
          <p>Selecciona un cliente de la lista para ver su perfil detallado, planes e historial de progresos.</p>
        </div>

        <div *ngIf="selectedClient()" class="glass-panel detail-card fade-in">
          <div class="detail-header">
            <div class="client-title">
              <h4>{{ selectedClient().nombre }}</h4>
              <p>{{ selectedClient().email }}</p>
            </div>
            <button (click)="unselectClient()" class="btn-close-detail">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="close-icon">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="detail-body">
            <!-- TABS -->
            <div class="detail-tabs">
              <button (click)="activeTab.set('profile')" [class.active-tab]="activeTab() === 'profile'">Perfil</button>
              <button (click)="activeTab.set('progress')" [class.active-tab]="activeTab() === 'progress'">Progresos</button>
              <button (click)="activeTab.set('plans')" [class.active-tab]="activeTab() === 'plans'">Planes</button>
            </div>

            <!-- PROFILE TAB -->
            <div *ngIf="activeTab() === 'profile'" class="tab-pane fade-in">
              <div class="profile-metrics">
                <div class="metric-box">
                  <span class="metric-val">{{ selectedClient().edad || '--' }}</span>
                  <span class="metric-lbl">Edad (años)</span>
                </div>
                <div class="metric-box">
                  <span class="metric-val">{{ selectedClient().peso || '--' }} kg</span>
                  <span class="metric-lbl">Peso inicial</span>
                </div>
                <div class="metric-box">
                  <span class="metric-val">{{ selectedClient().altura ? (selectedClient().altura + ' m') : '--' }}</span>
                  <span class="metric-lbl">Estatura</span>
                </div>
              </div>

              <div class="profile-info-list">
                <div class="info-item">
                  <span class="info-lbl">Género</span>
                  <span class="info-val font-cap">{{ selectedClient().genero || 'No especificado' }}</span>
                </div>
                <div class="info-item">
                  <span class="info-lbl">Teléfono</span>
                  <span class="info-val">{{ selectedClient().telefono || 'No especificado' }}</span>
                </div>
                <div class="info-item">
                  <span class="info-lbl">Seguidores</span>
                  <span class="info-val badge badge-blue">{{ selectedClient().seguidores_count }}</span>
                </div>
                <div class="info-item">
                  <span class="info-lbl">Seguidos</span>
                  <span class="info-val badge badge-blue">{{ selectedClient().seguidos_count }}</span>
                </div>
              </div>
            </div>

            <!-- PROGRESS TAB -->
            <div *ngIf="activeTab() === 'progress'" class="tab-pane fade-in">
              <!-- WEIGHT HISTORY GRAPH -->
              <div class="progress-section">
                <h5>Historial de Peso</h5>
                
                <div *ngIf="loadingLogs()" class="loading-state-mini">
                  <span class="spinner-mini"></span>
                  <p>Cargando pesos...</p>
                </div>

                <div *ngIf="!loadingLogs() && weightLogs().length === 0" class="empty-state-mini">
                  <p>No se han registrado pesos diarios en la app.</p>
                </div>

                <div *ngIf="!loadingLogs() && weightLogs().length > 0" class="graph-card">
                  <!-- CUSTOM DYNAMIC SVG LINE GRAPH -->
                  <svg viewBox="0 0 300 120" class="svg-graph">
                    <!-- Graph grid lines -->
                    <line x1="10" y1="20" x2="290" y2="20" stroke="rgba(255,255,255,0.03)" stroke-width="1" />
                    <line x1="10" y1="60" x2="290" y2="60" stroke="rgba(255,255,255,0.03)" stroke-width="1" />
                    <line x1="10" y1="100" x2="290" y2="100" stroke="rgba(255,255,255,0.03)" stroke-width="1" />
                    
                    <!-- Line path -->
                    <path 
                      [attr.d]="svgPath()" 
                      fill="none" 
                      stroke="url(#graphGradient)" 
                      stroke-width="3" 
                      stroke-linecap="round" />
                      
                    <!-- Markers -->
                    <circle 
                      *ngFor="let pt of graphPoints()" 
                      [attr.cx]="pt.x" 
                      [attr.cy]="pt.y" 
                      r="4" 
                      fill="#10b981" 
                      stroke="#fff" 
                      stroke-width="1.5" 
                      [attr.title]="pt.weight + ' kg - ' + pt.date" />

                    <!-- Gradient definition -->
                    <defs>
                      <linearGradient id="graphGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#3b82f6" />
                        <stop offset="100%" stop-color="#10b981" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  <div class="graph-legend">
                    <span>{{ weightLogs()[0].fecha | date:'dd/MM/yy' }} ({{ weightLogs()[0].peso }}kg)</span>
                    <span>{{ weightLogs()[weightLogs().length - 1].fecha | date:'dd/MM/yy' }} ({{ weightLogs()[weightLogs().length - 1].peso }}kg)</span>
                  </div>
                </div>
              </div>

              <!-- COMPLETED WORKOUTS LIST -->
              <div class="progress-section margin-top">
                <h5>Historial de Entrenamientos</h5>
                
                <div *ngIf="loadingLogs()" class="loading-state-mini">
                  <span class="spinner-mini"></span>
                </div>

                <div *ngIf="!loadingLogs() && workoutLogs().length === 0" class="empty-state-mini">
                  <p>No se han registrado entrenamientos completados.</p>
                </div>

                <div *ngIf="!loadingLogs() && workoutLogs().length > 0" class="workouts-log-list">
                  <div *ngFor="let w of workoutLogs()" class="workout-log-item glass-panel">
                    <div class="log-meta">
                      <span class="log-title">{{ w.rutina_nombre || 'Entrenamiento Libre' }}</span>
                      <span class="log-date">{{ w.fecha | date:'dd/MM/yy' }}</span>
                    </div>
                    <p class="log-desc">Completó {{ w.ejercicios?.length || 0 }} ejercicios</p>
                  </div>
                </div>
              </div>
            </div>

            <!-- PLANS TAB -->
            <div *ngIf="activeTab() === 'plans'" class="tab-pane fade-in">
              <!-- DIETS -->
              <div class="plan-section">
                <h5>Planes Nutricionales (Dietas)</h5>
                <div *ngIf="loadingPlans()" class="loading-state-mini">
                  <span class="spinner-mini"></span>
                </div>
                <div *ngIf="!loadingPlans() && dietas().length === 0" class="empty-state-mini">
                  <p>No hay planes nutricionales creados.</p>
                </div>
                <div *ngIf="!loadingPlans() && dietas().length > 0" class="plans-list">
                  <div *ngFor="let d of dietas()" class="plan-item glass-panel">
                    <div class="plan-meta">
                      <span class="plan-name">{{ d.nombre }}</span>
                      <span class="badge badge-emerald" *ngIf="d.activa">Activo</span>
                    </div>
                    <p class="plan-detail">{{ d.kcal_objetivo || '0' }} Kcal Objetivo</p>
                  </div>
                </div>
              </div>

              <!-- ROUTINES -->
              <div class="plan-section margin-top">
                <h5>Planes de Entrenamiento (Rutinas)</h5>
                <div *ngIf="loadingPlans()" class="loading-state-mini">
                  <span class="spinner-mini"></span>
                </div>
                <div *ngIf="!loadingPlans() && rutinas().length === 0" class="empty-state-mini">
                  <p>No hay planes de entrenamiento creados.</p>
                </div>
                <div *ngIf="!loadingPlans() && rutinas().length > 0" class="plans-list">
                  <div *ngFor="let r of rutinas()" class="plan-item glass-panel">
                    <div class="plan-meta">
                      <span class="plan-name">{{ r.nombre }}</span>
                      <span class="badge badge-blue" *ngIf="r.activa">Activo</span>
                    </div>
                    <p class="plan-detail">{{ r.dias?.length || 0 }} Días sugeridos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .clients-container {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 24px;
      align-items: start;
    }

    @media (max-width: 1024px) {
      .clients-container {
        grid-template-columns: 1fr;
      }
    }

    .main-column {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .header-row {
      display: flex;
      align-items: center;
    }

    .header-row h3 {
      font-size: 20px;
      font-weight: 600;
    }

    .table-card {
      padding: 10px;
      border-radius: 20px;
    }

    .client-row {
      cursor: pointer;
    }

    .selected-row {
      background-color: rgba(16, 185, 129, 0.08) !important;
      border-left: 3px solid var(--primary);
    }

    .font-medium {
      font-weight: 500;
    }

    .btn-action {
      background: transparent;
      border: none;
      cursor: pointer;
      padding: 6px;
      border-radius: 8px;
      transition: all var(--transition-fast);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .btn-delete {
      color: var(--text-muted);
    }
    .btn-delete:hover {
      background-color: var(--danger-glow);
      color: var(--danger);
    }

    .action-icon {
      width: 18px;
      height: 18px;
    }

    /* GOAL BADGES */
    .getGoalBadge {
      font-size: 11px;
    }

    /* SIDE COLUMN DETAILS */
    .side-column {
      position: sticky;
      top: 110px;
    }

    .no-selection-card {
      padding: 40px;
      text-align: center;
      border-radius: 24px;
      color: var(--text-secondary);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 20px;
      min-height: 300px;
    }

    .hint-icon {
      width: 48px;
      height: 48px;
      color: var(--text-muted);
    }

    .no-selection-card p {
      font-size: 14px;
      line-height: 1.5;
    }

    .detail-card {
      padding: 30px;
      border-radius: 24px;
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 1px solid var(--glass-border);
      padding-bottom: 16px;
    }

    .client-title h4 {
      font-size: 18px;
      font-weight: 600;
    }

    .client-title p {
      font-size: 12px;
      color: var(--text-muted);
      margin-top: 2px;
    }

    .btn-close-detail {
      background: transparent;
      border: none;
      cursor: pointer;
      color: var(--text-secondary);
      padding: 4px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color var(--transition-fast);
    }

    .btn-close-detail:hover {
      background-color: rgba(255, 255, 255, 0.05);
      color: var(--text-primary);
    }

    .close-icon {
      width: 18px;
      height: 18px;
    }

    .detail-tabs {
      display: flex;
      border-bottom: 1px solid var(--glass-border);
      gap: 20px;
      margin-bottom: 20px;
    }

    .detail-tabs button {
      background: transparent;
      border: none;
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 500;
      padding: 8px 4px;
      cursor: pointer;
      position: relative;
      transition: color var(--transition-fast);
    }

    .detail-tabs button:hover {
      color: var(--text-primary);
    }

    .active-tab {
      color: var(--primary) !important;
    }

    .active-tab::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 0;
      right: 0;
      height: 2px;
      background-color: var(--primary);
      border-radius: 999px;
    }

    /* PROFILE TAB */
    .profile-metrics {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 12px;
      margin-bottom: 24px;
    }

    .metric-box {
      background: rgba(255,255,255,0.015);
      border: 1px solid var(--glass-border);
      border-radius: 12px;
      padding: 14px;
      text-align: center;
      display: flex;
      flex-direction: column;
    }

    .metric-val {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .metric-lbl {
      font-size: 11px;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .profile-info-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .info-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13.5px;
      border-bottom: 1px solid rgba(255,255,255,0.03);
      padding-bottom: 8px;
    }

    .info-lbl {
      color: var(--text-secondary);
    }

    .info-val {
      font-weight: 500;
    }

    .font-cap {
      text-transform: capitalize;
    }

    /* PROGRESS TAB */
    .progress-section {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .margin-top {
      margin-top: 24px;
    }

    .progress-section h5 {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-secondary);
      border-left: 2px solid var(--primary);
      padding-left: 8px;
    }

    .graph-card {
      background: rgba(0,0,0,0.2);
      border: 1px solid var(--glass-border);
      padding: 16px;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .svg-graph {
      width: 100%;
      height: auto;
      overflow: visible;
    }

    .graph-legend {
      display: flex;
      justify-content: space-between;
      font-size: 10px;
      color: var(--text-muted);
    }

    .workouts-log-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 200px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .workout-log-item {
      padding: 12px;
      border-radius: 12px;
      border-color: rgba(255, 255, 255, 0.04);
      background: rgba(255,255,255,0.005);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .log-meta {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
    }

    .log-title {
      font-weight: 600;
      color: var(--text-primary);
    }

    .log-date {
      color: var(--text-muted);
    }

    .log-desc {
      font-size: 11px;
      color: var(--text-secondary);
    }

    /* PLANS TAB */
    .plan-section {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .plan-section h5 {
      font-size: 14px;
      font-weight: 600;
      color: var(--text-secondary);
      border-left: 2px solid var(--secondary);
      padding-left: 8px;
    }

    .plans-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .plan-item {
      padding: 14px;
      border-radius: 14px;
      background: rgba(255,255,255,0.005);
      border-color: rgba(255,255,255,0.04);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .plan-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .plan-name {
      font-size: 13.5px;
      font-weight: 600;
    }

    .plan-detail {
      font-size: 11.5px;
      color: var(--text-muted);
    }

    /* COMMON LOADERS */
    .loading-state, .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 250px;
      color: var(--text-muted);
      gap: 12px;
    }

    .loading-state-mini, .empty-state-mini {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 100px;
      color: var(--text-muted);
      gap: 8px;
      font-size: 12px;
      background: rgba(255,255,255,0.005);
      border: 1px dashed var(--glass-border);
      border-radius: 12px;
    }

    .spinner {
      width: 24px;
      height: 24px;
      border: 3px solid rgba(255, 255, 255, 0.1);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    .spinner-mini {
      width: 16px;
      height: 16px;
      border: 2px solid rgba(255, 255, 255, 0.1);
      border-top-color: var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }
  `]
})
export class ClientManagementComponent implements OnInit {
  private readonly dataService = inject(DataService);

  readonly clients = signal<any[]>([]);
  readonly loading = signal<boolean>(true);
  readonly selectedClient = signal<any>(null);
  
  // Tabs: 'profile', 'progress', 'plans'
  readonly activeTab = signal<string>('profile');

  // Logs and plans tracking
  readonly weightLogs = signal<any[]>([]);
  readonly workoutLogs = signal<any[]>([]);
  readonly dietas = signal<any[]>([]);
  readonly rutinas = signal<any[]>([]);
  readonly loadingLogs = signal<boolean>(false);
  readonly loadingPlans = signal<boolean>(false);

  // SVG calculations
  readonly svgPath = signal<string>('');
  readonly graphPoints = signal<any[]>([]);

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients(): void {
    this.loading.set(true);
    this.dataService.getClients().subscribe({
      next: (data) => {
        this.clients.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  selectClient(client: any): void {
    this.selectedClient.set(client);
    this.activeTab.set('profile');
    this.loadClientLogsAndPlans(client._id);
  }

  unselectClient(): void {
    this.selectedClient.set(null);
  }

  loadClientLogsAndPlans(clientId: string): void {
    this.loadingLogs.set(true);
    this.loadingPlans.set(true);

    // Get weight and workout logs
    this.dataService.getClientWeightLogs(clientId).subscribe({
      next: (logs) => {
        // Sort logs ascending by date
        const sorted = (logs || []).sort((a, b) => new Date(a.fecha).getTime() - new Date(b.fecha).getTime());
        this.weightLogs.set(sorted);
        this.calculateSVGGraph(sorted);
        this.loadingLogs.set(false);
      },
      error: () => this.loadingLogs.set(false)
    });

    this.dataService.getClientWorkoutLogs(clientId).subscribe({
      next: (logs) => this.workoutLogs.set(logs || []),
      error: () => {}
    });

    // Get plans
    this.dataService.getClientDietas(clientId).subscribe({
      next: (dietas) => this.dietas.set(dietas || []),
      error: () => this.loadingPlans.set(false)
    });

    this.dataService.getClientRutinas(clientId).subscribe({
      next: (rutinas) => {
        this.rutinas.set(rutinas || []);
        this.loadingPlans.set(false);
      },
      error: () => this.loadingPlans.set(false)
    });
  }

  calculateSVGGraph(logs: any[]): void {
    if (!logs || logs.length === 0) {
      this.svgPath.set('');
      this.graphPoints.set([]);
      return;
    }

    const width = 280;
    const height = 80;
    const padding = 10;

    const weights = logs.map(l => l.peso);
    const minW = Math.min(...weights) - 1;
    const maxW = Math.max(...weights) + 1;
    const diffW = maxW - minW || 1;

    const points: any[] = [];
    let pathString = '';

    logs.forEach((log, index) => {
      // Calculate X: spaced evenly
      const x = padding + (index / (logs.length - 1 || 1)) * width;
      // Calculate Y: mapped between padding and height-padding
      const y = height - padding - ((log.peso - minW) / diffW) * (height - padding * 2);
      
      points.push({
        x: Math.round(x),
        y: Math.round(y),
        weight: log.peso,
        date: new Date(log.fecha).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
      });

      if (index === 0) {
        pathString += `M ${Math.round(x)} ${Math.round(y)}`;
      } else {
        pathString += ` L ${Math.round(x)} ${Math.round(y)}`;
      }
    });

    this.svgPath.set(pathString);
    this.graphPoints.set(points);
  }

  getGoalBadge(objective: string): string {
    if (!objective) return 'badge-outline';
    const obj = objective.toLowerCase();
    if (obj.includes('perder') || obj.includes('bajar') || obj.includes('definir') || obj.includes('peso')) {
      return 'badge-danger';
    }
    if (obj.includes('ganar') || obj.includes('subir') || obj.includes('volumen') || obj.includes('musculo')) {
      return 'badge-emerald';
    }
    return 'badge-warning';
  }

  deleteClient(id: string): void {
    if (!confirm('¿Estás seguro de que deseas eliminar permanentemente a este cliente? Se borrarán todos sus planes, seguimientos e historial.')) return;
    this.dataService.deleteClient(id).subscribe({
      next: () => {
        if (this.selectedClient() && this.selectedClient()._id === id) {
          this.unselectClient();
        }
        this.loadClients();
      },
      error: (err) => alert(err.error?.error || 'Error al eliminar cliente.')
    });
  }
}
