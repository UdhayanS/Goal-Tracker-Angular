import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly DEMO_USER = {
    username: 'udhayan',
    password: 'udhayan'
  };

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    if (
      username === this.DEMO_USER.username &&
      password === this.DEMO_USER.password
    ) {
      localStorage.setItem('loggedIn', 'true');
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem('loggedIn');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('loggedIn') === 'true';
  }
}
