import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { DailyGoalComponent } from './goals/daily-goal/daily-goal.component';
import { AuthGuard } from './core/guards/auth.guard';
import { DailyStatusComponent } from './daily-status/daily-status.component';

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'daily-status', component: DailyStatusComponent, canActivate: [AuthGuard]},

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },

  {
    path: 'daily-goal',
    component: DailyGoalComponent,
    canActivate: [AuthGuard]
  },

  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
