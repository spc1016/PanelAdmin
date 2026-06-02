import { Routes } from '@angular/router';
import { authGuard } from './services/auth.guard';
import { LoginComponent } from './components/login/login';
import { AdminLayoutComponent } from './components/layout/layout';
import { DashboardComponent } from './components/dashboard/dashboard';
import { ClientManagementComponent } from './components/clients/clients';
import { AdminManagementComponent } from './components/admins/admins';
import { CatalogManagementComponent } from './components/catalog/catalog';
import { CommunityModerationComponent } from './components/community/community';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'clients', component: ClientManagementComponent },
      { path: 'admins', component: AdminManagementComponent },
      { path: 'catalog', component: CatalogManagementComponent },
      { path: 'community', component: CommunityModerationComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'login' }
];
