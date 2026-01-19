import { inject, Injectable } from '@angular/core';
import { CanActivate,  Router } from '@angular/router';
import { AuthenticationService } from './authentication.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuardService implements CanActivate {
  private authService = inject(AuthenticationService);
  private router  = inject(Router);

  canActivate(): boolean {
    const userName = this.authService.getCurrentUser();

    if(userName === 'Admin123'){
      console.log("Entered name",userName);
      return true;
    }
    window.alert("Invalid name");
    this.router.navigate(['/']);
    
    return false;
  }

  constructor() { }
}
