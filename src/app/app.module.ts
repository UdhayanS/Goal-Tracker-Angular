import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

// Add this import for animations
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { CoreModule } from './core/core.module';
import { GoalsModule } from './goals/goals.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthModule } from './auth/auth.module';

// Material modules
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { DailyStatusComponent } from './daily-status/daily-status.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    DailyStatusComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule, // ✅ Add here
    CoreModule,
    AuthModule,
    GoalsModule,
    AppRoutingModule,
    // Material modules
    MatCardModule,
    MatProgressBarModule,
    MatIconModule,
    FormsModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
