import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AdminGuardService } from './admin-guard.service';
import { LoginComponent } from './login/login.component';

export const routes: Routes = [
    { path:'', component: LoginComponent},
    { path: 'admin-dashboard',component: AdminDashboardComponent, canActivate: [AdminGuardService]},
    { path: '**', redirectTo: ''}
];
