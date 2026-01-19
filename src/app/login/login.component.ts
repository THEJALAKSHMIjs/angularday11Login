import { Component, inject } from '@angular/core';
import { AuthenticationService } from '../authentication.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
    userName : string = '';
    
  private  authService = inject(AuthenticationService);
  private router = inject(Router);
  loginSuccess: boolean = this.authService.isLoggedIn();

  invalidUserName(): Boolean{
    return this.userName!=='Admin123' && this.userName!=='Theja';
  }

  login(): void{
    try{
      this.loginSuccess =this.authService.login(this.userName);
      
      if(this.loginSuccess && this.userName==='Admin123'){
        this.router.navigate(['/admin-dashboard']);

      console.log("hello!",this.userName);}
      
    }catch(error){
      console.error('Login error');
    }
  }

  logout(): void{
    this.authService.logout();
    this.loginSuccess = false;
  }

}
