import { Component, OnInit, OnDestroy } from '@angular/core';
import { trigger, transition, style, animate } from '@angular/animations';
import { GoalService } from '../core/services/goal.service';
import { Task } from '../core/dashboard/task';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  animations: [
    trigger('fadeSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate(
          '600ms ease-out',
          style({ opacity: 1, transform: 'translateY(0)' })
        )
      ])
    ])
  ]
})
export class DashboardComponent implements OnInit, OnDestroy {

  totalDays = 365;
  daysPassed = 0;
  completedDays = 0;
  progressPercentage = 0;

  // 🕒 Clock (3 parts)
  currentTime = '';
  timePassed = '';
  timeRemaining = '';

  clockInterval: any;

  // 💡 Powerful Quotes
  quotes: string[] = [
    "Discipline beats motivation.",
    "Win the day before it wins you.",
    "Consistency builds unstoppable momentum.",
    "Today’s effort is tomorrow’s success.",
    "No excuses. Only results."
  ];
  currentQuote = '';
  quoteIndex = 0;

  ngOnInit() {
    this.calculateProgress();
    this.startClock();
    this.startQuotes();

    this.calculateProgress();
    this.startClock();
    this.startQuotes();
    this.generateDaySteps();
    this.loadTasks();
  }

  calculateProgress() {
    const startDate = new Date('2026-01-01'); // adjust if needed
    const today = new Date();

    const diffTime = today.getTime() - startDate.getTime();
    this.daysPassed = Math.max(
      Math.floor(diffTime / (1000 * 60 * 60 * 24)),
      0
    );

    this.completedDays = this.daysPassed+1;
    this.progressPercentage = Math.min(
      Math.floor((this.completedDays / this.totalDays) * 100),
      100
    );
  }

  // 🕒 CLOCK LOGIC
  startClock() {
    this.updateClock();
    this.clockInterval = setInterval(() => {
      this.updateClock();
    }, 1000);
  }

  updateClock() {
    const now = new Date();

    // Current Time
    this.currentTime = now.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    // Start & End of Day
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // Time Passed
    const passedMs = now.getTime() - startOfDay.getTime();
    this.timePassed = this.formatTime(passedMs);

    // Time Remaining
    const remainingMs = endOfDay.getTime() - now.getTime();
    this.timeRemaining = this.formatTime(remainingMs);
  }

  formatTime(ms: number): string {
    const totalSeconds = Math.floor(ms / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${this.pad(hours)}:${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  pad(value: number): string {
    return value.toString().padStart(2, '0');
  }

  // 💡 Quotes
  startQuotes() {
    this.currentQuote = this.quotes[0];
    setInterval(() => {
      this.quoteIndex = (this.quoteIndex + 1) % this.quotes.length;
      this.currentQuote = this.quotes[this.quoteIndex];
    }, 6000);
  }

  ngOnDestroy() {
    clearInterval(this.clockInterval);
  }

  daySteps: { completed: boolean }[] = [];

  generateDaySteps() {
    const today = new Date();
    const day = today.getDay();
    // Sunday = 0, Monday = 1

    const mondayIndex = day === 0 ? 6 : day - 1;

    this.daySteps = Array.from({ length: 7 }, (_, index) => ({
      completed: index <= mondayIndex
    }));
  }


  tasks: Task[] = [];

  loadTasks() {
    const todayKey = new Date().toDateString();
    const stored = JSON.parse(localStorage.getItem(todayKey) || '{}');

    const taskNames = [
      'Practice English',
      'LeetCode',
      'Drink 3L Water',
      'Exercise'
    ];

    this.tasks = taskNames.map(name => ({
      name,
      completed: stored[name] ?? false
    }));
  }
  toggleTask(task: Task) {
    task.completed = !task.completed;

    const todayKey = new Date().toDateString();
    const stored = JSON.parse(localStorage.getItem(todayKey) || '{}');

    stored[task.name] = task.completed;
    localStorage.setItem(todayKey, JSON.stringify(stored));
  }

}
