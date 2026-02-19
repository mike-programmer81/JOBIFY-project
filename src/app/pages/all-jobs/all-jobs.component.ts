import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface Job {
  id: number;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: string;
  salary: string;
  skills: string[];
  match: number;
  saved: boolean;
  tags: string[];
  level: string;
  remote: boolean;
  description?: string;
  postedDate?: string;
  applicants?: number;
}

@Component({
  selector: 'app-all-jobs',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './all-jobs.component.html',
  styleUrls: ['./all-jobs.component.css']
})
export class AllJobsComponent implements OnInit {
  // فیلترها
  filters = {
    search: '',
    location: '',
    type: '',
    level: '',
    remote: false,
    minSalary: 0,
    maxSalary: 30
  };

  // لیست کامل مشاغل
  allJobs: Job[] = [
    {
      id: 1,
      title: 'توسعه‌دهنده فرانت‌اند',
      company: 'شرکت فناوری داده',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'تهران',
      type: 'تمام‌وقت',
      salary: '۱۰-۱۵ میلیون',
      skills: ['Angular', 'TypeScript', 'RxJS'],
      match: 85,
      saved: false,
      tags: ['Angular', 'فرانت‌اند', 'TypeScript', 'تهران'],
      level: 'متوسط',
      remote: false,
      description: 'شرکت فناوری داده به دنبال یک توسعه‌دهنده فرانت‌اند با تجربه Angular می‌گردد',
      postedDate: '۲ روز پیش',
      applicants: 12
    },
    {
      id: 2,
      title: 'توسعه‌دهنده Angular',
      company: 'استارت‌آپ پردازش',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'اصفهان',
      type: 'دورکاری',
      salary: '۱۲-۱۸ میلیون',
      skills: ['Angular', 'NgRx', 'SCSS'],
      match: 92,
      saved: false,
      tags: ['Angular', 'فرانت‌اند', 'NgRx', 'اصفهان'],
      level: 'پیشرفته',
      remote: true,
      description: 'استارت‌آپ پردازش در حال توسعه یک محصول جدید است و به تیم خود نیروی متخصص اضافه می‌کند',
      postedDate: '۱ روز پیش',
      applicants: 8
    },
    {
      id: 3,
      title: 'توسعه‌دهنده فرانت‌اند',
      company: 'آژانس دیجیتال',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'تهران',
      type: 'پاره‌وقت',
      salary: '۸-۱۲ میلیون',
      skills: ['React', 'Next.js', 'Tailwind'],
      match: 65,
      saved: false,
      tags: ['React', 'فرانت‌اند', 'Next.js', 'تهران'],
      level: 'متوسط',
      remote: false,
      description: 'آژانس دیجیتال به دنبال یک توسعه‌دهنده فرانت‌اند برای پروژه‌های خود می‌گردد',
      postedDate: '۳ روز پیش',
      applicants: 15
    },
    {
      id: 4,
      title: 'توسعه‌دهنده فول استک',
      company: 'همکاران سیستم',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'تهران',
      type: 'تمام‌وقت',
      salary: '۱۵-۲۰ میلیون',
      skills: ['Angular', 'Node.js', 'MongoDB'],
      match: 78,
      saved: false,
      tags: ['Angular', 'Node.js', 'فول استک', 'تهران'],
      level: 'پیشرفته',
      remote: false,
      description: 'همکاران سیستم به دنبال یک توسعه‌دهنده فول استک برای تیم محصول خود می‌گردد',
      postedDate: '۵ روز پیش',
      applicants: 22
    },
    {
      id: 5,
      title: 'توسعه‌دهنده فرانت‌اند',
      company: 'دیجی کالا',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'تهران',
      type: 'تمام‌وقت',
      salary: '۱۲-۱۸ میلیون',
      skills: ['React', 'TypeScript', 'Redux'],
      match: 70,
      saved: false,
      tags: ['React', 'TypeScript', 'فرانت‌اند', 'تهران'],
      level: 'متوسط',
      remote: false,
      description: 'دیجی‌کالا به دنبال یک توسعه‌دهنده فرانت‌اند با تجربه React می‌گردد',
      postedDate: '۱ هفته پیش',
      applicants: 45
    },
    {
      id: 6,
      title: 'توسعه‌دهنده Angular',
      company: 'اسنپ',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'تهران',
      type: 'تمام‌وقت',
      salary: '۱۵-۲۵ میلیون',
      skills: ['Angular', 'RxJS', 'SCSS'],
      match: 95,
      saved: false,
      tags: ['Angular', 'فرانت‌اند', 'RxJS', 'تهران'],
      level: 'پیشرفته',
      remote: false,
      description: 'اسنپ به دنبال یک توسعه‌دهنده ارشد Angular برای تیم فنی خود می‌گردد',
      postedDate: '۴ روز پیش',
      applicants: 18
    },
    {
      id: 7,
      title: 'توسعه‌دهنده فرانت‌اند',
      company: 'تپسی',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'تهران',
      type: 'تمام‌وقت',
      salary: '۱۰-۱۵ میلیون',
      skills: ['Vue.js', 'TypeScript', 'Tailwind'],
      match: 55,
      saved: false,
      tags: ['Vue.js', 'فرانت‌اند', 'TypeScript', 'تهران'],
      level: 'متوسط',
      remote: false,
      description: 'تپسی به دنبال یک توسعه‌دهنده فرانت‌اند با تجربه Vue.js می‌گردد',
      postedDate: '۶ روز پیش',
      applicants: 25
    },
    {
      id: 8,
      title: 'توسعه‌دهنده فرانت‌اند',
      company: 'کافه بازار',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'تهران',
      type: 'تمام‌وقت',
      salary: '۱۲-۲۰ میلیون',
      skills: ['Angular', 'TypeScript', 'RxJS'],
      match: 88,
      saved: false,
      tags: ['Angular', 'فرانت‌اند', 'TypeScript', 'تهران'],
      level: 'پیشرفته',
      remote: false,
      description: 'کافه بازار به دنبال یک توسعه‌دهنده Angular برای تیم محصول می‌گردد',
      postedDate: '۳ روز پیش',
      applicants: 14
    },
    {
      id: 9,
      title: 'توسعه‌دهنده فرانت‌اند',
      company: 'آپارات',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'تهران',
      type: 'تمام‌وقت',
      salary: '۱۰-۱۶ میلیون',
      skills: ['React', 'TypeScript', 'Next.js'],
      match: 68,
      saved: false,
      tags: ['React', 'فرانت‌اند', 'Next.js', 'تهران'],
      level: 'متوسط',
      remote: false,
      description: 'آپارات به دنبال یک توسعه‌دهنده فرانت‌اند برای تیم پلتفرم خود می‌گردد',
      postedDate: '۲ روز پیش',
      applicants: 10
    },
    {
      id: 10,
      title: 'توسعه‌دهنده فرانت‌اند',
      company: 'توسعه وب',
      logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
      location: 'مشهد',
      type: 'دورکاری',
      salary: '۸-۱۲ میلیون',
      skills: ['Angular', 'TypeScript', 'Tailwind'],
      match: 72,
      saved: false,
      tags: ['Angular', 'فرانت‌اند', 'TypeScript', 'مشهد'],
      level: 'مبتدی',
      remote: true,
      description: 'شرکت توسعه وب به دنبال یک توسعه‌دهنده فرانت‌اند برای پروژه‌های دورکاری می‌گردد',
      postedDate: '۱ هفته پیش',
      applicants: 30
    }
  ];

  filteredJobs: Job[] = [];
  sortBy: 'match' | 'date' | 'salary' = 'match';
  
  // برای نمایش مقادیر فیلترها
  selectedLocation: string = '';
  selectedType: string = '';
  selectedLevel: string = '';

  ngOnInit() {
    this.applyFilters();
  }

  // اعمال فیلترها
  applyFilters() {
    this.filteredJobs = this.allJobs.filter(job => {
      // فیلتر جستجو (عنوان یا شرکت)
      if (this.filters.search) {
        const searchTerm = this.filters.search.toLowerCase();
        const titleMatch = job.title.toLowerCase().includes(searchTerm);
        const companyMatch = job.company.toLowerCase().includes(searchTerm);
        const skillMatch = job.skills.some(skill => skill.toLowerCase().includes(searchTerm));
        if (!titleMatch && !companyMatch && !skillMatch) {
          return false;
        }
      }
      
      // فیلتر موقعیت
      if (this.filters.location && job.location !== this.filters.location) {
        return false;
      }
      
      // فیلتر نوع قرارداد
      if (this.filters.type && job.type !== this.filters.type) {
        return false;
      }
      
      // فیلتر سطح
      if (this.filters.level && job.level !== this.filters.level) {
        return false;
      }
      
      // فیلتر دورکاری
      if (this.filters.remote && !job.remote) {
        return false;
      }
      
      // فیلتر حقوق
      const salaryNumbers = job.salary.match(/\d+/g);
      if (salaryNumbers && salaryNumbers.length > 0) {
        const minJobSalary = parseInt(salaryNumbers[0]) || 0;
        const maxJobSalary = parseInt(salaryNumbers[1]) || minJobSalary;
        
        if (minJobSalary > this.filters.maxSalary || maxJobSalary < this.filters.minSalary) {
          return false;
        }
      }
      
      return true;
    });

    this.sortJobs();
  }

  // مرتب‌سازی
  sortJobs() {
    if (this.sortBy === 'match') {
      this.filteredJobs.sort((a, b) => b.match - a.match);
    } else if (this.sortBy === 'date') {
      // مرتب‌سازی بر اساس تاریخ (ساده شده)
      this.filteredJobs.sort((a, b) => {
        const dateA = this.parseDate(a.postedDate || '');
        const dateB = this.parseDate(b.postedDate || '');
        return dateB - dateA;
      });
    } else if (this.sortBy === 'salary') {
      this.filteredJobs.sort((a, b) => {
        const aMax = this.extractMaxSalary(a.salary);
        const bMax = this.extractMaxSalary(b.salary);
        return bMax - aMax;
      });
    }
  }

  // تابع کمکی برای استخراج ماکزیمم حقوق
  extractMaxSalary(salary: string): number {
    const numbers = salary.match(/\d+/g);
    if (numbers && numbers.length > 0) {
      return parseInt(numbers[numbers.length - 1]) || 0;
    }
    return 0;
  }

  // تابع کمکی برای تبدیل تاریخ
  parseDate(dateStr: string): number {
    if (dateStr.includes('روز')) {
      return Date.now() - parseInt(dateStr) * 24 * 60 * 60 * 1000;
    }
    return Date.now();
  }

  // ریست فیلترها
  resetFilters() {
    this.filters = {
      search: '',
      location: '',
      type: '',
      level: '',
      remote: false,
      minSalary: 0,
      maxSalary: 30
    };
    this.selectedLocation = '';
    this.selectedType = '';
    this.selectedLevel = '';
    this.applyFilters();
  }

  // دریافت رنگ بر اساس درصد تطابق
  getMatchColor(percentage: number): string {
    if (percentage >= 80) return 'linear-gradient(135deg, #22c55e, #16a34a)';
    if (percentage >= 60) return 'linear-gradient(135deg, #eab308, #ca8a04)';
    if (percentage >= 40) return 'linear-gradient(135deg, #f97316, #ea580c)';
    return 'linear-gradient(135deg, #ef4444, #dc2626)';
  }

  // ذخیره شغل
  toggleSaveJob(job: Job) {
    job.saved = !job.saved;
    // ذخیره در localStorage
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs') || '[]');
    if (job.saved) {
      if (!savedJobs.includes(job.id)) {
        savedJobs.push(job.id);
      }
    } else {
      const index = savedJobs.indexOf(job.id);
      if (index > -1) {
        savedJobs.splice(index, 1);
      }
    }
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
  }

  // ارسال درخواست
  applyForJob(job: Job) {
    alert(`✅ درخواست شما برای "${job.title}" در "${job.company}" با موفقیت ارسال شد`);
  }

  // دریافت لیست موقعیت‌های منحصربه‌فرد برای فیلتر
  getUniqueLocations(): string[] {
    return [...new Set(this.allJobs.map(job => job.location))];
  }

  // دریافت لیست نوع قراردادهای منحصربه‌فرد
  getUniqueTypes(): string[] {
    return [...new Set(this.allJobs.map(job => job.type))];
  }

  // دریافت لیست سطوح منحصربه‌فرد
  getUniqueLevels(): string[] {
    return [...new Set(this.allJobs.map(job => job.level))];
  }

  // به‌روزرسانی فیلتر موقعیت
  onLocationChange() {
    this.filters.location = this.selectedLocation;
    this.applyFilters();
  }

  // به‌روزرسانی فیلتر نوع قرارداد
  onTypeChange() {
    this.filters.type = this.selectedType;
    this.applyFilters();
  }

  // به‌روزرسانی فیلتر سطح
  onLevelChange() {
    this.filters.level = this.selectedLevel;
    this.applyFilters();
  }

  // به‌روزرسانی فیلتر دورکاری
  onRemoteChange() {
    this.applyFilters();
  }

  // به‌روزرسانی محدوده حقوق
  onSalaryChange() {
    this.applyFilters();
  }
}