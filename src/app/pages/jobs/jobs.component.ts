import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-jobs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="jobs-container">
      <!-- هدر صفحه -->
      <div class="jobs-header">
        <h1>فرصت‌های شغلی</h1>
        <p>{{ jobs.length }} موقعیت شغلی پیدا شد</p>
      </div>

      <!-- بخش جستجو و فیلتر -->
      <div class="jobs-filter-section">
        <div class="search-box">
          <input 
            type="text" 
            [(ngModel)]="searchTerm" 
            (ngModelChange)="filterJobs()"
            placeholder="جستجوی عنوان شغل، شرکت یا مهارت..."
            class="search-input">
          <span class="search-icon">🔍</span>
        </div>

        <div class="filter-row">
          <div class="filter-group">
            <select [(ngModel)]="filters.jobType" (change)="filterJobs()" class="filter-select">
              <option value="">همه نوع قرارداد</option>
              <option value="تمام‌وقت">تمام‌وقت</option>
              <option value="پاره‌وقت">پاره‌وقت</option>
              <option value="دورکاری">دورکاری</option>
              <option value="کارآموزی">کارآموزی</option>
            </select>

            <select [(ngModel)]="filters.experience" (change)="filterJobs()" class="filter-select">
              <option value="">همه سطوح</option>
              <option value="0-1">کمتر از ۱ سال</option>
              <option value="1-3">۱ تا ۳ سال</option>
              <option value="3-5">۳ تا ۵ سال</option>
              <option value="5+">بیشتر از ۵ سال</option>
            </select>

            <select [(ngModel)]="filters.location" (change)="filterJobs()" class="filter-select">
              <option value="">همه شهرها</option>
              <option value="تهران">تهران</option>
              <option value="اصفهان">اصفهان</option>
              <option value="شیراز">شیراز</option>
              <option value="مشهد">مشهد</option>
              <option value="تبریز">تبریز</option>
            </select>
          </div>

          <button class="btn-reset" (click)="resetFilters()">🗑️ پاک کردن فیلترها</button>
        </div>
      </div>

      <!-- نتایج جستجو -->
      <div class="jobs-results">
        <div *ngIf="filteredJobs.length === 0" class="no-results">
          <img src="https://cdn-icons-png.flaticon.com/512/4076/4076478.png" alt="No results" width="150">
          <h3>موقعیت شغلی یافت نشد</h3>
          <p>فیلترهای جستجو را تغییر دهید یا بعداً دوباره امتحان کنید.</p>
        </div>

        <div *ngFor="let job of filteredJobs" class="job-card">
          <div class="job-card-header">
            <div class="company-logo">
              <img [src]="job.companyLogo || 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png'" 
                   [alt]="job.company">
            </div>
            <div class="job-info">
              <h3><a [routerLink]="['/jobs', job.id]">{{ job.title }}</a></h3>
              <div class="company-name">{{ job.company }}</div>
              <div class="job-meta">
                <span class="location">📍 {{ job.location }}</span>
                <span class="job-type" [ngClass]="job.jobType">{{ job.jobType }}</span>
                <span class="salary">💰 {{ job.salary || 'توافقی' }}</span>
              </div>
            </div>
            <div class="match-percentage" *ngIf="job.matchPercentage">
              <div class="match-circle" [style.background]="getMatchColor(job.matchPercentage)">
                {{ job.matchPercentage }}%
              </div>
              <span>تطابق</span>
            </div>
          </div>

          <div class="job-skills">
            <span *ngFor="let skill of job.requiredSkills" class="skill-tag">
              {{ skill }}
            </span>
          </div>

          <div class="job-footer">
            <div class="posted-date">
              📅 {{ job.postedDate | date:'yyyy/MM/dd' }}
            </div>
            <div class="job-actions">
              <button class="btn-save" (click)="saveJob(job)">
                ⭐ ذخیره
              </button>
              <a [routerLink]="['/jobs', job.id]" class="btn-apply">
                مشاهده و ارسال رزومه
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- صفحه‌بندی -->
      <div class="pagination" *ngIf="totalPages > 1">
        <button [disabled]="currentPage === 1" (click)="changePage(currentPage - 1)">
          قبلی
        </button>
        <span *ngFor="let page of getPages()" 
              [class.active]="page === currentPage"
              (click)="changePage(page)">
          {{ page }}
        </span>
        <button [disabled]="currentPage === totalPages" (click)="changePage(currentPage + 1)">
          بعدی
        </button>
      </div>
    </div>
  `,
  styles: [`
    .jobs-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .jobs-header {
      margin-bottom: 30px;
    }

    .jobs-header h1 {
      color: #333;
      font-size: 2rem;
      margin-bottom: 10px;
    }

    .jobs-header p {
      color: #666;
    }

    .jobs-filter-section {
      background: white;
      padding: 25px;
      border-radius: 15px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      margin-bottom: 30px;
    }

    .search-box {
      position: relative;
      margin-bottom: 20px;
    }

    .search-input {
      width: 100%;
      padding: 15px 45px 15px 20px;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      font-size: 1.1rem;
      transition: all 0.3s;
    }

    .search-input:focus {
      border-color: #764ba2;
      outline: none;
    }

    .search-icon {
      position: absolute;
      left: 20px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 1.2rem;
    }

    .filter-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 20px;
    }

    .filter-group {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
    }

    .filter-select {
      padding: 12px 25px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      background: white;
      color: #333;
      cursor: pointer;
    }

    .btn-reset {
      padding: 12px 25px;
      background: #f44336;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }

    .job-card {
      background: white;
      border-radius: 15px;
      padding: 25px;
      margin-bottom: 20px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      transition: transform 0.3s;
    }

    .job-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 5px 20px rgba(0,0,0,0.15);
    }

    .job-card-header {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .company-logo img {
      width: 70px;
      height: 70px;
      border-radius: 10px;
      object-fit: cover;
    }

    .job-info {
      flex: 1;
    }

    .job-info h3 {
      margin: 0 0 10px 0;
      font-size: 1.3rem;
    }

    .job-info h3 a {
      color: #333;
      text-decoration: none;
    }

    .company-name {
      color: #666;
      margin-bottom: 10px;
    }

    .job-meta {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;
      color: #777;
      font-size: 0.95rem;
    }

    .job-type {
      padding: 3px 10px;
      border-radius: 15px;
      font-size: 0.85rem;
    }

    .تمام‌وقت { background: #e3f2fd; color: #1976d2; }
    .پاره‌وقت { background: #fff3e0; color: #f57c00; }
    .دورکاری { background: #e8f5e9; color: #388e3c; }
    .کارآموزی { background: #f3e5f5; color: #7b1fa2; }

    .match-percentage {
      text-align: center;
    }

    .match-circle {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 1.2rem;
      margin-bottom: 5px;
    }

    .job-skills {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 20px;
    }

    .skill-tag {
      padding: 6px 15px;
      background: #f0f0f0;
      border-radius: 20px;
      font-size: 0.9rem;
      color: #555;
    }

    .job-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 15px;
      border-top: 1px solid #eee;
      padding-top: 20px;
    }

    .job-actions {
      display: flex;
      gap: 15px;
    }

    .btn-save {
      padding: 10px 25px;
      background: white;
      border: 2px solid #764ba2;
      color: #764ba2;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-save:hover {
      background: #764ba2;
      color: white;
    }

    .btn-apply {
      padding: 10px 30px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      text-decoration: none;
      border-radius: 8px;
      border: none;
      cursor: pointer;
    }

    .no-results {
      text-align: center;
      padding: 50px;
      color: #666;
    }

    .pagination {
      display: flex;
      justify-content: center;
      gap: 10px;
      margin-top: 40px;
    }

    .pagination button {
      padding: 10px 15px;
      border: 1px solid #ddd;
      background: white;
      border-radius: 5px;
      cursor: pointer;
    }

    .pagination span {
      padding: 10px 15px;
      border: 1px solid #ddd;
      border-radius: 5px;
      cursor: pointer;
    }

    .pagination .active {
      background: #764ba2;
      color: white;
      border-color: #764ba2;
    }

    @media (max-width: 768px) {
      .job-card-header {
        flex-direction: column;
      }
      
      .match-percentage {
        align-self: flex-start;
      }
    }
  `]
})
export class JobsComponent implements OnInit {
  jobs: any[] = [];
  filteredJobs: any[] = [];
  searchTerm: string = '';
  
  filters = {
    jobType: '',
    experience: '',
    location: ''
  };

  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 1;

  ngOnInit() {
    this.loadJobs();
  }

  loadJobs() {
    // نمونه داده‌های آزمایشی
    this.jobs = [
      {
        id: 1,
        title: 'توسعه‌دهنده فرانت‌اند',
        company: 'شرکت فناوری داده',
        companyLogo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
        location: 'تهران',
        jobType: 'تمام‌وقت',
        salary: '۱۰-۱۵ میلیون تومان',
        requiredSkills: ['Angular', 'TypeScript', 'RxJS', 'HTML/CSS'],
        postedDate: new Date('2026-01-15'),
        matchPercentage: 85,
        experience: '3-5'
      },
      {
        id: 2,
        title: 'توسعه‌دهنده بک‌اند',
        company: 'استارت‌آپ پردازش',
        location: 'اصفهان',
        jobType: 'دورکاری',
        salary: '۱۲-۱۸ میلیون تومان',
        requiredSkills: ['Node.js', 'Python', 'MongoDB', 'Express'],
        postedDate: new Date('2026-01-20'),
        matchPercentage: 60,
        experience: '1-3'
      },
      {
        id: 3,
        title: 'طراح UI/UX',
        company: 'آژانس دیجیتال',
        location: 'تهران',
        jobType: 'پاره‌وقت',
        salary: '۸-۱۲ میلیون تومان',
        requiredSkills: ['Figma', 'Adobe XD', 'طراحی واکنش‌گرا'],
        postedDate: new Date('2026-01-25'),
        matchPercentage: 45,
        experience: '0-1'
      }
    ];

    this.filterJobs();
  }

  filterJobs() {
    this.filteredJobs = this.jobs.filter(job => {
      let matches = true;

      // جستجو در عنوان، شرکت و مهارت‌ها
      if (this.searchTerm) {
        const term = this.searchTerm.toLowerCase();
        matches = matches && (
          job.title.toLowerCase().includes(term) ||
          job.company.toLowerCase().includes(term) ||
          job.requiredSkills.some((skill: string) => skill.toLowerCase().includes(term))
        );
      }

      // فیلتر نوع قرارداد
      if (this.filters.jobType) {
        matches = matches && job.jobType === this.filters.jobType;
      }

      // فیلتر مکان
      if (this.filters.location) {
        matches = matches && job.location === this.filters.location;
      }

      // فیلتر سابقه کار
      if (this.filters.experience) {
        matches = matches && job.experience === this.filters.experience;
      }

      return matches;
    });

    this.totalPages = Math.ceil(this.filteredJobs.length / this.itemsPerPage);
    this.currentPage = 1;
  }

  resetFilters() {
    this.searchTerm = '';
    this.filters = {
      jobType: '',
      experience: '',
      location: ''
    };
    this.filterJobs();
  }

  saveJob(job: any) {
    console.log('ذخیره شغل:', job);
    alert('شغل مورد نظر ذخیره شد!');
  }

  getMatchColor(percentage: number): string {
    if (percentage >= 70) return '#4CAF50';
    if (percentage >= 40) return '#FFC107';
    return '#F44336';
  }

  changePage(page: number) {
    this.currentPage = page;
  }

  getPages(): number[] {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }
}