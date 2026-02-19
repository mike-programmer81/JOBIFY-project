import { Injectable } from '@angular/core';
import { Job } from '../models/job.model';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class JobService {
  // لیست مشاغل نمونه
  getJobs(userSkills: string[]): Job[] {
    const allJobs: Job[] = [
      { id: 1, title: 'توسعه‌دهنده فرانت‌اند', company: 'شرکت فناوری', requiredSkills: ['Angular', 'TypeScript'], jobType: 'تمام‌وقت', matchPercentage: 85 },
      { id: 2, title: 'طراح UI/UX', company: 'استارت‌آپ', requiredSkills: ['Figma', 'طراحی'], jobType: 'پاره‌وقت', matchPercentage: 60 },
    ];

    // منطق ساده محاسبه تطابق
    return allJobs.map(job => ({
      ...job,
      matchPercentage: this.calculateMatch(userSkills, job.requiredSkills)
    })).sort((a, b) => b.matchPercentage - a.matchPercentage); // مرتب‌سازی بر اساس بیشترین تطابق
  }

  private calculateMatch(userSkills: string[], requiredSkills: string[]): number {
    const matched = requiredSkills.filter(skill => userSkills.includes(skill)).length;
    return (matched / requiredSkills.length) * 100;
  }
}