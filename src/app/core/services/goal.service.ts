import { Injectable } from '@angular/core';
import { FirebaseService } from './firebase.service';

export interface DailyGoal {
  english: boolean;
  leetcode: boolean;
  water: boolean;
  exercise: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class GoalService {

  constructor(private firebase: FirebaseService) {}

  private getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  // Save today's goals
  saveTodayGoals(goals: DailyGoal): Promise<void> {
    const date = this.getTodayDate();
    return this.firebase.setData(`goals/${date}`, goals);
  }

  // Get today's goals
  getTodayGoals(): Promise<DailyGoal | null> {
    const date = this.getTodayDate();
    return this.firebase.getData(`goals/${date}`);
  }

  // Get all goals (for dashboard analytics)
  getAllGoals(): Promise<Record<string, DailyGoal>> {
    return this.firebase.getData('goals');
  }

  // Calculate completion percentage for a day
  calculateDailyCompletion(goals: DailyGoal): number {
    const values = Object.values(goals);
    const completed = values.filter(v => v).length;
    return (completed / values.length) * 100;
  }
}
