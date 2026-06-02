import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="catalog-wrapper fade-in">
      <!-- TABS -->
      <div class="catalog-tabs glass-panel">
        <button 
          (click)="activeCatalog.set('foods')" 
          [class.active-cat-tab]="activeCatalog() === 'foods'" 
          class="cat-tab">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="cat-icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" />
          </svg>
          Alimentos Maestro
        </button>
        <button 
          (click)="activeCatalog.set('exercises')" 
          [class.active-cat-tab]="activeCatalog() === 'exercises'" 
          class="cat-tab">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="cat-icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Ejercicios Maestro
        </button>
      </div>

      <!-- FOODS CATALOG SECTION -->
      <div *ngIf="activeCatalog() === 'foods'" class="catalog-pane fade-in">
        <div class="header-row">
          <div class="search-bar">
            <input 
              type="text" 
              [(ngModel)]="searchFoodQuery" 
              class="glass-input" 
              placeholder="Buscar alimento por nombre..." />
          </div>
          <button (click)="openFoodModal()" class="btn btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Agregar Alimento
          </button>
        </div>

        <div class="glass-panel table-card">
          <div *ngIf="loadingFoods()" class="loading-state">
            <span class="spinner"></span>
          </div>
          <div *ngIf="!loadingFoods() && filteredFoods().length === 0" class="empty-state">
            <p>No se encontraron alimentos en el catálogo.</p>
          </div>
          <div *ngIf="!loadingFoods() && filteredFoods().length > 0" class="table-container">
            <table class="master-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Calorías (kcal)</th>
                  <th>Proteínas (g)</th>
                  <th>Carbohidratos (g)</th>
                  <th>Grasas (g)</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let food of filteredFoods()">
                  <td class="font-medium">{{ food.nombre }}</td>
                  <td><span class="badge badge-warning">{{ food.calorias || 0 }} kcal</span></td>
                  <td>{{ food.proteinas || 0 }}g</td>
                  <td>{{ food.carbohidratos || 0 }}g</td>
                  <td>{{ food.grasas || 0 }}g</td>
                  <td class="action-cell">
                    <button (click)="openFoodModal(food)" class="btn-action btn-edit" title="Editar alimento">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="action-icon">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button (click)="deleteFood(food._id)" class="btn-action btn-delete" title="Eliminar alimento">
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

      <!-- EXERCISES CATALOG SECTION -->
      <div *ngIf="activeCatalog() === 'exercises'" class="catalog-pane fade-in">
        <div class="header-row">
          <div class="search-bar">
            <input 
              type="text" 
              [(ngModel)]="searchExerciseQuery" 
              class="glass-input" 
              placeholder="Buscar ejercicio por nombre o grupo muscular..." />
          </div>
          <button (click)="openExerciseModal()" class="btn btn-secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="btn-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Agregar Ejercicio
          </button>
        </div>

        <div class="glass-panel table-card">
          <div *ngIf="loadingExercises()" class="loading-state">
            <span class="spinner"></span>
          </div>
          <div *ngIf="!loadingExercises() && filteredExercises().length === 0" class="empty-state">
            <p>No se encontraron ejercicios en el catálogo.</p>
          </div>
          <div *ngIf="!loadingExercises() && filteredExercises().length > 0" class="table-container">
            <table class="master-table">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Grupo Muscular</th>
                  <th>Duración (min)</th>
                  <th>Descripción</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let ex of filteredExercises()">
                  <td class="font-medium">{{ ex.nombre }}</td>
                  <td><span class="badge badge-blue">{{ ex.grupo_muscular || 'General' }}</span></td>
                  <td>{{ ex.duracion_minutos || '--' }} min</td>
                  <td class="text-desc-col" [title]="ex.descripcion">{{ ex.descripcion || 'Sin descripción' }}</td>
                  <td class="action-cell">
                    <button (click)="openExerciseModal(ex)" class="btn-action btn-edit" title="Editar ejercicio">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="action-icon">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button (click)="deleteExercise(ex._id)" class="btn-action btn-delete" title="Eliminar ejercicio">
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

      <!-- FOOD MODAL (ADD / EDIT) -->
      <div *ngIf="showFoodModal()" class="modal-overlay fade-in">
        <div class="glass-panel modal-card fade-in">
          <div class="modal-header">
            <h4>{{ editFoodId() ? 'Editar Alimento' : 'Nuevo Alimento' }}</h4>
            <button (click)="closeFoodModal()" class="btn-close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="close-icon">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <form (ngSubmit)="onSubmitFood()" #foodForm="ngForm">
            <div class="form-group">
              <label for="f-nombre">Nombre del Alimento</label>
              <input 
                type="text" 
                id="f-nombre" 
                name="nombre" 
                [(ngModel)]="foodModel.nombre" 
                required 
                class="glass-input" 
                placeholder="Ej. Pechuga de Pollo" />
            </div>
            <div class="form-row">
              <div class="form-group flex-1">
                <label for="f-kcal">Calorías (kcal)</label>
                <input 
                  type="number" 
                  id="f-kcal" 
                  name="calorias" 
                  [(ngModel)]="foodModel.calorias" 
                  class="glass-input" 
                  placeholder="0" />
              </div>
              <div class="form-group flex-1">
                <label for="f-prot">Proteínas (g)</label>
                <input 
                  type="number" 
                  id="f-prot" 
                  name="proteinas" 
                  [(ngModel)]="foodModel.proteinas" 
                  class="glass-input" 
                  placeholder="0" />
              </div>
            </div>
            <div class="form-row">
              <div class="form-group flex-1">
                <label for="f-carb">Carbohidratos (g)</label>
                <input 
                  type="number" 
                  id="f-carb" 
                  name="carbohidratos" 
                  [(ngModel)]="foodModel.carbohidratos" 
                  class="glass-input" 
                  placeholder="0" />
              </div>
              <div class="form-group flex-1">
                <label for="f-gras">Grasas (g)</label>
                <input 
                  type="number" 
                  id="f-gras" 
                  name="grasas" 
                  [(ngModel)]="foodModel.grasas" 
                  class="glass-input" 
                  placeholder="0" />
              </div>
            </div>
            <div class="modal-actions">
              <button type="button" (click)="closeFoodModal()" class="btn btn-outline">Cancelar</button>
              <button type="submit" [disabled]="foodForm.invalid || savingFood()" class="btn btn-primary">
                {{ savingFood() ? 'Guardando...' : 'Guardar' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- EXERCISE MODAL (ADD / EDIT) -->
      <div *ngIf="showExerciseModal()" class="modal-overlay fade-in">
        <div class="glass-panel modal-card fade-in">
          <div class="modal-header">
            <h4>{{ editExerciseId() ? 'Editar Ejercicio' : 'Nuevo Ejercicio' }}</h4>
            <button (click)="closeExerciseModal()" class="btn-close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="close-icon">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <form (ngSubmit)="onSubmitExercise()" #exerciseForm="ngForm">
            <div class="form-group">
              <label for="ex-nombre">Nombre del Ejercicio</label>
              <input 
                type="text" 
                id="ex-nombre" 
                name="nombre" 
                [(ngModel)]="exerciseModel.nombre" 
                required 
                class="glass-input" 
                placeholder="Ej. Press de Banca" />
            </div>
            <div class="form-row">
              <div class="form-group flex-1">
                <label for="ex-grupo">Grupo Muscular</label>
                <input 
                  type="text" 
                  id="ex-grupo" 
                  name="grupo_muscular" 
                  [(ngModel)]="exerciseModel.grupo_muscular" 
                  class="glass-input" 
                  placeholder="Ej. Pecho, Piernas, Espalda" />
              </div>
              <div class="form-group flex-1">
                <label for="ex-dur">Duración Sugerida (min)</label>
                <input 
                  type="number" 
                  id="ex-dur" 
                  name="duracion_minutos" 
                  [(ngModel)]="exerciseModel.duracion_minutos" 
                  class="glass-input" 
                  placeholder="Ej. 10" />
              </div>
            </div>
            <div class="form-group">
              <label for="ex-desc">Instrucciones / Descripción</label>
              <textarea 
                id="ex-desc" 
                name="descripcion" 
                [(ngModel)]="exerciseModel.descripcion" 
                class="glass-input textarea-input" 
                placeholder="Describe la forma técnica recomendada..."></textarea>
            </div>
            <div class="modal-actions">
              <button type="button" (click)="closeExerciseModal()" class="btn btn-outline">Cancelar</button>
              <button type="submit" [disabled]="exerciseForm.invalid || savingExercise()" class="btn btn-secondary">
                {{ savingExercise() ? 'Guardando...' : 'Guardar' }}
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  `,
  styles: [`
    .catalog-wrapper {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .catalog-tabs {
      display: flex;
      padding: 6px;
      border-radius: 16px;
      gap: 8px;
    }

    .cat-tab {
      flex: 1;
      background: transparent;
      border: none;
      padding: 12px;
      border-radius: 12px;
      color: var(--text-secondary);
      font-size: 14.5px;
      font-weight: 500;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      transition: all var(--transition-fast);
    }

    .cat-tab:hover {
      color: var(--text-primary);
      background-color: rgba(255, 255, 255, 0.02);
    }

    .active-cat-tab {
      background-color: rgba(255,255,255,0.05) !important;
      color: var(--text-primary) !important;
      border: 1px solid var(--glass-border);
      box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    }

    .cat-icon {
      width: 18px;
      height: 18px;
    }

    .catalog-pane {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .header-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 20px;
    }

    .search-bar {
      flex-grow: 1;
      max-width: 400px;
    }

    .btn-icon {
      width: 16px;
      height: 16px;
    }

    .table-card {
      padding: 10px;
      border-radius: 20px;
    }

    .action-cell {
      display: flex;
      gap: 8px;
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

    .btn-edit {
      color: var(--text-muted);
    }
    .btn-edit:hover {
      background-color: var(--secondary-glow);
      color: var(--secondary);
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

    .text-desc-col {
      max-width: 250px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--text-secondary);
    }

    /* MODALS */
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
      max-width: 480px;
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

    .form-row {
      display: flex;
      gap: 16px;
    }

    .flex-1 {
      flex: 1;
    }

    label {
      font-size: 13px;
      color: var(--text-secondary);
      font-weight: 500;
    }

    .textarea-input {
      min-height: 100px;
      resize: vertical;
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 30px;
      border-top: 1px solid var(--glass-border);
      padding-top: 20px;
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
export class CatalogManagementComponent implements OnInit {
  private readonly dataService = inject(DataService);

  readonly activeCatalog = signal<string>('foods'); // 'foods' or 'exercises'
  
  // Foods state
  readonly foods = signal<any[]>([]);
  readonly loadingFoods = signal<boolean>(true);
  readonly showFoodModal = signal<boolean>(false);
  readonly editFoodId = signal<string | null>(null);
  readonly savingFood = signal<boolean>(false);
  searchFoodQuery = '';
  foodModel = { nombre: '', calorias: 0, proteinas: 0, carbohidratos: 0, grasas: 0 };

  // Exercises state
  readonly exercises = signal<any[]>([]);
  readonly loadingExercises = signal<boolean>(true);
  readonly showExerciseModal = signal<boolean>(false);
  readonly editExerciseId = signal<string | null>(null);
  readonly savingExercise = signal<boolean>(false);
  searchExerciseQuery = '';
  exerciseModel = { nombre: '', descripcion: '', grupo_muscular: '', duracion_minutos: 0 };

  ngOnInit(): void {
    this.loadFoods();
    this.loadExercises();
  }

  // --- FOODS METHODS ---
  loadFoods(): void {
    this.loadingFoods.set(true);
    this.dataService.getFoods().subscribe({
      next: (data) => {
        this.foods.set(data);
        this.loadingFoods.set(false);
      },
      error: () => this.loadingFoods.set(false)
    });
  }

  filteredFoods(): any[] {
    const q = this.searchFoodQuery.toLowerCase().trim();
    if (!q) return this.foods();
    return this.foods().filter(f => f.nombre?.toLowerCase().includes(q));
  }

  openFoodModal(food?: any): void {
    if (food) {
      this.editFoodId.set(food._id);
      this.foodModel = {
        nombre: food.nombre || '',
        calorias: food.calorias || 0,
        proteinas: food.proteinas || 0,
        carbohidratos: food.carbohidratos || 0,
        grasas: food.grasas || 0
      };
    } else {
      this.editFoodId.set(null);
      this.foodModel = { nombre: '', calorias: 0, proteinas: 0, carbohidratos: 0, grasas: 0 };
    }
    this.showFoodModal.set(true);
  }

  closeFoodModal(): void {
    this.showFoodModal.set(false);
  }

  onSubmitFood(): void {
    this.savingFood.set(true);
    const id = this.editFoodId();
    
    const obs = id 
      ? this.dataService.updateFood(id, this.foodModel) 
      : this.dataService.createFood(this.foodModel);

    obs.subscribe({
      next: () => {
        this.savingFood.set(false);
        this.closeFoodModal();
        this.loadFoods();
      },
      error: (err) => {
        this.savingFood.set(false);
        alert(err.error?.error || 'Error al guardar alimento.');
      }
    });
  }

  deleteFood(id: string): void {
    if (!confirm('¿Estás seguro de que deseas eliminar este alimento del catálogo maestro?')) return;
    this.dataService.deleteFood(id).subscribe({
      next: () => this.loadFoods(),
      error: (err) => alert(err.error?.error || 'Error al eliminar alimento.')
    });
  }

  // --- EXERCISES METHODS ---
  loadExercises(): void {
    this.loadingExercises.set(true);
    this.dataService.getExercises().subscribe({
      next: (data) => {
        this.exercises.set(data);
        this.loadingExercises.set(false);
      },
      error: () => this.loadingExercises.set(false)
    });
  }

  filteredExercises(): any[] {
    const q = this.searchExerciseQuery.toLowerCase().trim();
    if (!q) return this.exercises();
    return this.exercises().filter(e => 
      e.nombre?.toLowerCase().includes(q) || 
      e.grupo_muscular?.toLowerCase().includes(q)
    );
  }

  openExerciseModal(ex?: any): void {
    if (ex) {
      this.editExerciseId.set(ex._id);
      this.exerciseModel = {
        nombre: ex.nombre || '',
        descripcion: ex.descripcion || '',
        grupo_muscular: ex.grupo_muscular || '',
        duracion_minutos: ex.duracion_minutos || 0
      };
    } else {
      this.editExerciseId.set(null);
      this.exerciseModel = { nombre: '', descripcion: '', grupo_muscular: '', duracion_minutos: 0 };
    }
    this.showExerciseModal.set(true);
  }

  closeExerciseModal(): void {
    this.showExerciseModal.set(false);
  }

  onSubmitExercise(): void {
    this.savingExercise.set(true);
    const id = this.editExerciseId();

    const obs = id
      ? this.dataService.updateExercise(id, this.exerciseModel)
      : this.dataService.createExercise(this.exerciseModel);

    obs.subscribe({
      next: () => {
        this.savingExercise.set(false);
        this.closeExerciseModal();
        this.loadExercises();
      },
      error: (err) => {
        this.savingExercise.set(false);
        alert(err.error?.error || 'Error al guardar ejercicio.');
      }
    });
  }

  deleteExercise(id: string): void {
    if (!confirm('¿Estás seguro de que deseas eliminar este ejercicio del catálogo maestro?')) return;
    this.dataService.deleteExercise(id).subscribe({
      next: () => this.loadExercises(),
      error: (err) => alert(err.error?.error || 'Error al eliminar ejercicio.')
    });
  }
}
