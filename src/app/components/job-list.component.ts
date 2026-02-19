import { Component, Input } from '@angular/core';
import { Job } from '../models/job.model';
import { JobCardComponent } from '../components/job-card.component';
@Component({
  selector: 'app-job-list',
   imports: [JobCardComponent],
  template: `
    <div class="job-list">
      <h2>پیشنهادات شغلی برای شما</h2>
      <div *ngFor="let job of jobs">
        <app-job-card [job]="job"></app-job-card>
      </div>
      <div *ngIf="jobs.length === 0">
        <p>هیچ شغل مطابقی یافت نشد. مهارت‌های خود را در پروفایل به‌روز کنید.</p>
      </div>
    </div>
  `
})
export class JobListComponent {
  @Input() jobs: Job[] = []; // لیست مشاغل از طریق ورودی دریافت می‌شود
}