import { Component, Input } from '@angular/core';
import { Job } from '../models/job.model';

@Component({
  selector: 'app-job-card',
  template: `
    <div class="job-card" [class.high-match]="job.matchPercentage > 70">
      <h3>{{ job.title }}</h3>
      <p>شرکت: {{ job.company }}</p>
      <p>نوع قرارداد: {{ job.jobType }}</p>
      <p>مهارت‌های موردنیاز: {{ job.requiredSkills.join(', ') }}</p>
      <div class="match-bar">
        <span>تطابق: {{ job.matchPercentage }}%</span>
        <div class="bar">
          <div [style.width.%]="job.matchPercentage"></div>
        </div>
      </div>
      <button>ارسال رزومه</button>
    </div>
  `,
  styles: [`
    .job-card { border: 1px solid #ddd; padding: 15px; margin: 10px 0; border-radius: 8px; }
    .high-match { border-right: 5px solid #4CAF50; } // هایلایت برای تطابق بالا
    .match-bar .bar { height: 10px; background: #eee; margin-top: 5px; }
    .match-bar .bar div { height: 100%; background: #4CAF50; }
  `]
})
export class JobCardComponent {
  @Input() job!: Job;
}