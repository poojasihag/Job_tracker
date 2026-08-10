import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/applications/dashboard/dashboard.component';
import { ApplicationFormComponent } from './features/applications/application-form/application-form.component';
import { ApplicationDetailsComponent } from './features/applications/application-details/application-details.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'applications/new', component: ApplicationFormComponent, canActivate: [authGuard] },
  { path: 'applications/:id', component: ApplicationDetailsComponent, canActivate: [authGuard] },
  { path: 'applications/:id/edit', component: ApplicationFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'dashboard' },
];
