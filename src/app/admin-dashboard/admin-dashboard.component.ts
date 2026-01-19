import { Component, inject } from '@angular/core';
import { AuthenticationService } from '../authentication.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent {
  private authService = inject(AuthenticationService);
  private router = inject(Router);
  
   logout(): void{
    this.authService.logout();
    this.router.navigate(['']);
  }

}
