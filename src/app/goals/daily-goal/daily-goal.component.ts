import { Component, OnInit } from '@angular/core';
import { GoalService, DailyGoal } from '../../core/services/goal.service';

@Component({
  selector: 'app-daily-goal',
  templateUrl: './daily-goal.component.html',
  styleUrls: ['./daily-goal.component.css']
})
export class DailyGoalComponent implements OnInit {

  goals: DailyGoal = {
    english: false,
    leetcode: false,
    water: false,
    exercise: false
  };

  completion = 0;

  constructor(private goalService: GoalService) {}

  async ngOnInit() {
    const todayGoals = await this.goalService.getTodayGoals();
    if (todayGoals) {
      this.goals = todayGoals;
      this.updateCompletion();
    }
  }

  async saveGoals() {
    await this.goalService.saveTodayGoals(this.goals);
    this.updateCompletion();
    alert('Goals saved successfully ✅');
  }

  updateCompletion() {
    this.completion = this.goalService.calculateDailyCompletion(this.goals);
  }
}
