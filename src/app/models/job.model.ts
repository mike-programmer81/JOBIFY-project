export class Job {
  id: number = 0;
  title: string = '';
  company: string = '';
  requiredSkills: string[] = [];
  jobType: 'تمام‌وقت' | 'پاره‌وقت' | 'دورکاری' = 'تمام‌وقت';
  matchPercentage: number = 0;
}