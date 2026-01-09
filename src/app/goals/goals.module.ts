import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DailyGoalComponent } from './daily-goal/daily-goal.component';

@NgModule({
  declarations: [
    DailyGoalComponent
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    DailyGoalComponent
  ]
})
export class GoalsModule {}
