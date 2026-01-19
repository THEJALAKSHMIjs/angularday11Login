import { Component, inject, NgModule } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthenticationService } from './authentication.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'DemoRouting';
  userName : string = '';
  private  authService = inject(AuthenticationService);
  private router = inject(Router);

  login(): void{
    try{
      const loginSuccess: Boolean=this.authService.login(this.userName);
      
      if(loginSuccess && this.userName==='Admin'){
        this.router.navigate(['/admin-dashboard']);

      console.log("hi",this.userName);}
    }catch(error){
      console.error('Login failed');
    }
  }

  logout(): void{
    this.authService.logout();
  }
}
