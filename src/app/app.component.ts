import { Component } from '@angular/core';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <nav *ngIf="isLoggedIn()" class="navbar flex gap-4 items-center">
  <a routerLink="/dashboard" class="hover:text-blue-600 transition">Dashboard</a>
  <a routerLink="/daily-goal" class="hover:text-blue-600 transition">Today</a>
  <a routerLink="/daily-status" class="hover:text-blue-600 transition">Daily Status</a> <!-- NEW LINK -->
  <button 
    (click)="logout()" 
    class="ml-auto bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
  >
    Logout
  </button>
</nav>


    <router-outlet></router-outlet>
  `,
  styles: [`
    .navbar {
      display: flex;
      gap: 1rem;
      padding: 1rem;
      background: linear-gradient(to right, #6366f1, #8b5cf6);
      color: white;
      align-items: center;
    }
    a {
      color: white;
      text-decoration: none;
      font-weight: 500;
    }
    button {
      margin-left: auto;
      background: #ef4444;
      border: none;
      padding: 0.5rem 1rem;
      color: white;
      border-radius: 0.5rem;
      cursor: pointer;
    }
  `]
})
export class AppComponent {

  constructor(private authService: AuthService) {}

  title = '';

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout(): void {
    this.authService.logout();
  }
}
