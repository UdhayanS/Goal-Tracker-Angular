import { Component, OnInit } from '@angular/core';
import { DailyGoal, GoalService } from '../core/services/goal.service';

interface DailyGoalWithDate {
  date: string;
  goals: DailyGoal;
  completion: number;
}

@Component({
  selector: 'app-daily-status',
  templateUrl: './daily-status.component.html',
  styleUrls: ['./daily-status.component.css']
})
export class DailyStatusComponent implements OnInit {

  dailyGoals: DailyGoalWithDate[] = [];
  filteredGoals: DailyGoalWithDate[] = [];
  loading = true;

  // Filter dates
  startDate: string = '';
  endDate: string = '';

  constructor(private goalService: GoalService) {}

  async ngOnInit() {
    await this.fetchDailyGoals();
  }

  async fetchDailyGoals() {
    this.loading = true;

    const allGoals = await this.goalService.getAllGoals(); 
    if (allGoals) {
      this.dailyGoals = Object.keys(allGoals).map(date => ({
        date,
        goals: allGoals[date],
        completion: this.goalService.calculateDailyCompletion(allGoals[date])
      }))
      // Sort descending
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      // Initially show all
      this.filteredGoals = [...this.dailyGoals];
    }

    this.loading = false;
  }

  // Filter function
  applyFilter() {
    const start = this.startDate ? new Date(this.startDate) : null;
    const end = this.endDate ? new Date(this.endDate) : null;

    this.filteredGoals = this.dailyGoals.filter(day => {
      const dayDate = new Date(day.date);
      if (start && dayDate < start) return false;
      if (end && dayDate > end) return false;
      return true;
    });
  }

  // Helper to display goal status
  goalStatus(goal: boolean) {
    return goal ? '✅' : '❌';
  }
}
