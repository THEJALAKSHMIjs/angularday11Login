import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  constructor() {

    
   }
   login (userName:string): boolean{
      if(userName=== 'Admin123' || userName==='Theja'){
        try{
        sessionStorage.setItem('authUser', userName);
        return true;
        }catch(error){
          console.error('Error');
          return false;
        }
      }
      return false;
    }

  logout(): void{
    sessionStorage.removeItem('authUser');
  }

  isLoggedIn(): boolean{
    return sessionStorage.getItem('authUser') !== null;
  }

  getCurrentUser(): string | null{
    return sessionStorage.getItem('authUser');
  }
}
