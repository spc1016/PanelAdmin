import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-admins',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admins-wrapper fade-in">
      <div class="header-row">
        <h3>Directorio de Administradores</h3>
        <button (click)="openModal()" class="btn btn-primary">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Registrar Administrador
        </button>
      </div>

      <div class="glass-panel table-card">
        <div *ngIf="loading()" class="loading-state">
          <span class="spinner"></span>
          <p>Cargando administradores...</p>
        </div>

        <div *ngIf="!loading() && admins().length === 0" class="empty-state">
          <p>No hay administradores registrados.</p>
        </div>

        <div *ngIf="!loading() && admins().length > 0" class="table-container">
          <table class="master-table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let admin of admins()">
                <td class="font-medium">{{ admin.nombre }}</td>
                <td>{{ admin.email }}</td>
                <td>{{ admin.telefono || 'Sin especificar' }}</td>
                <td>
                  <button (click)="deleteAdmin(admin._id)" class="btn-action btn-delete" title="Eliminar administrador">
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

      <!-- REGISTRATION MODAL -->
      <div *ngIf="showModal()" class="modal-overlay fade-in">
        <div class="glass-panel modal-card fade-in">
          <div class="modal-header">
            <h4>Nuevo Administrador</h4>
            <button (click)="closeModal()" class="btn-close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="close-icon">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <form (ngSubmit)="onSubmit()" #adminForm="ngForm">
            <div class="form-group">
              <label for="nombre">Nombre Completo</label>
              <input 
                type="text" 
                id="nombre" 
                name="nombre" 
                [(ngModel)]="newAdmin.nombre" 
                required 
                class="glass-input" 
                placeholder="Nombre del Coach" />
            </div>

            <div class="form-group">
              <label for="email">Correo Electrónico</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                [(ngModel)]="newAdmin.email" 
                required 
                email 
                class="glass-input" 
                placeholder="coach@nutricoach.com" />
            </div>

            <div class="form-group">
              <label for="telefono">Teléfono</label>
              <input 
                type="text" 
                id="telefono" 
                name="telefono" 
                [(ngModel)]="newAdmin.telefono" 
                class="glass-input" 
                placeholder="+34 600 000 000" />
            </div>

            <div class="form-group">
              <label for="password">Contraseña Temporal</label>
              <input 
                type="password" 
                id="password" 
                name="password" 
                [(ngModel)]="newAdmin.password" 
                required 
                minlength="6"
                class="glass-input" 
                placeholder="Min. 6 caracteres" />
            </div>

            <div *ngIf="errorMsg()" class="alert alert-danger">
              {{ errorMsg() }}
            </div>

            <div class="modal-actions">
              <button type="button" (click)="closeModal()" class="btn btn-outline">Cancelar</button>
              <button type="submit" [disabled]="adminForm.invalid || saving()" class="btn btn-primary">
                {{ saving() ? 'Registrando...' : 'Registrar' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admins-wrapper {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header-row h3 {
      font-size: 20px;
      font-weight: 600;
    }

    .btn-icon {
      width: 18px;
      height: 18px;
    }

    .table-card {
      padding: 10px;
      border-radius: 20px;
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

    /* MODAL STYLES */
    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      backdrop-filter: blur(4px);
    }

    .modal-card {
      width: 100%;
      max-width: 460px;
      padding: 30px;
      border-radius: 24px;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      border-bottom: 1px solid var(--glass-border);
      padding-bottom: 16px;
    }

    .modal-header h4 {
      font-size: 18px;
      font-weight: 600;
    }

    .btn-close {
      background: transparent;
      border: none;
      color: var(--text-secondary);
      cursor: pointer;
      padding: 4px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background-color var(--transition-fast);
    }

    .btn-close:hover {
      background-color: rgba(255, 255, 255, 0.05);
      color: var(--text-primary);
    }

    .close-icon {
      width: 18px;
      height: 18px;
    }

    .form-group {
      margin-bottom: 20px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    label {
      font-size: 13px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 30px;
      border-top: 1px solid var(--glass-border);
      padding-top: 20px;
    }

    .alert {
      padding: 10px;
      border-radius: 6px;
      font-size: 12.5px;
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.2);
      color: #fca5a5;
      margin-bottom: 16px;
    }

    .loading-state, .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 250px;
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
export class AdminManagementComponent implements OnInit {
  private readonly dataService = inject(DataService);

  readonly admins = signal<any[]>([]);
  readonly loading = signal<boolean>(true);
  readonly showModal = signal<boolean>(false);
  readonly saving = signal<boolean>(false);
  readonly errorMsg = signal<string>('');

  newAdmin = {
    nombre: '',
    email: '',
    telefono: '',
    password: ''
  };

  ngOnInit(): void {
    this.loadAdmins();
  }

  loadAdmins(): void {
    this.loading.set(true);
    this.dataService.getAdmins().subscribe({
      next: (data) => {
        this.admins.set(data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  openModal(): void {
    this.newAdmin = { nombre: '', email: '', telefono: '', password: '' };
    this.errorMsg.set('');
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
  }

  onSubmit(): void {
    this.saving.set(true);
    this.errorMsg.set('');
    this.dataService.createAdmin(this.newAdmin).subscribe({
      next: () => {
        this.saving.set(false);
        this.closeModal();
        this.loadAdmins();
      },
      error: (err) => {
        this.saving.set(false);
        this.errorMsg.set(err.error?.error || 'Error al registrar administrador.');
      }
    });
  }

  deleteAdmin(id: string): void {
    if (!confirm('¿Estás seguro de que deseas eliminar este administrador? Esta acción no se puede deshacer.')) return;
    this.dataService.deleteAdmin(id).subscribe({
      next: () => this.loadAdmins(),
      error: (err) => alert(err.error?.error || 'Error al eliminar administrador.')
    });
  }
}
