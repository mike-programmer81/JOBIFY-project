import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

// تعریف اینترفیس‌ها برای تایپ‌های مختلف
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
}

interface Company {
  id: number;
  name: string;
  logo: string;
  saved: boolean;
}

interface SavedJobItem {
  id: number;
  title: string;
  company: string;
  saved: boolean;
}

interface SavedCompanyItem {
  id: number;
  name: string;
  logo: string;
  saved: boolean;
}

// یونیون تایپ برای آیتم‌های لیست ذخیره شده
type SavedListItem = SavedJobItem | SavedCompanyItem;

interface SavedList {
  id: number;
  name: string;
  type: 'jobs' | 'companies';
  items: SavedListItem[];
  count: number;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  // اطلاعات کاربر
  userProfile = {
    name: 'میکائیل کاظمی',
    role: 'توسعه‌دهنده فرانت‌اند | متخصص Angular',
    location: 'تهران',
    experience: '۵ سال سابقه',
    profileComplete: true,
    email: 'mikaeil.kazemi@email.com',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    avatar: 'https://ui-avatars.com/api/?name=میکائیل+کاظمی&size=80&background=8b5cf6&color=fff&bold=true'
  };

  skills = [
    { name: 'Angular', level: 'حرفه‌ای', editable: false },
    { name: 'TypeScript', level: 'حرفه‌ای', editable: false },
    { name: 'JavaScript', level: 'متوسط', editable: false },
    { name: 'Tailwind CSS', level: 'متوسط', editable: false }
  ];

  // ========== دیتابیس مشاغل (۱۰ شغل مختلف) ==========
  // ❌ این خط رو پاک کن - قبلاً تعریف شده
  // allJobs: Job[] = [ ... ]; 

  // ========== لیست مشاغل پیشنهادی ==========
  recommendedJobs: Job[] = [];

  // ========== تعداد کل مشاغل برای نمایش ==========
  // ✅ این رو به عنوان property تعریف کن
  totalJobsCount: number = 10; // یا هر تعداد که داری

  // ========== لیست‌های ذخیره شده ==========
  savedLists: SavedList[] = [
    { 
      id: 1, 
      name: 'شرکت‌های برتر', 
      type: 'companies',
      items: [
        { id: 101, name: 'شرکت فناوری داده', logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png', saved: true },
        { id: 102, name: 'استارت‌آپ پردازش', logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png', saved: true }
      ],
      count: 2
    },
    { 
      id: 2, 
      name: 'شغل‌های ذخیره شده', 
      type: 'jobs',
      items: [
        { id: 1, title: 'توسعه‌دهنده فرانت‌اند', company: 'شرکت فناوری داده', saved: true }
      ],
      count: 1
    }
  ];

  activeSavedList: SavedList | null = null;
  showSavedItems = false;

  // وضعیت ویرایش
  editingMode = {
    profile: false,
    skills: false,
    currentEditSkill: -1
  };

  // کپی موقت برای ویرایش
  tempProfile = { ...this.userProfile };
  tempSkill = { name: '', level: 'مبتدی' };

  ngOnInit() {
    // بازیابی لیست‌های ذخیره شده از localStorage
    const savedListsData = localStorage.getItem('savedLists');
    if (savedListsData) {
      try {
        this.savedLists = JSON.parse(savedListsData);
      } catch (e) {
        console.error('خطا در بازیابی لیست‌ها', e);
      }
    }
    
    // محاسبه پیشنهادات شغلی بر اساس پروفایل
    this.calculateJobRecommendations();
  }

  // ========== تابع هوشمند محاسبه تطابق شغلی ==========
  calculateJobRecommendations() {
    // استخراج کلمات کلیدی از پروفایل کاربر
    const userSkills = this.skills.map(s => s.name.toLowerCase());
    const userLocation = this.userProfile.location;
    const userRole = this.userProfile.role.toLowerCase();
    const userExperience = parseInt(this.userProfile.experience) || 5;
    
    // تعریف allJobs در اینجا (اگر قبلاً تعریف نشده)
    const allJobs: Job[] = [
      {
        id: 1,
        title: 'توسعه‌دهنده فرانت‌اند',
        company: 'شرکت فناوری داده',
        logo: 'https://cdn-icons-png.flaticon.com/512/3271/3271428.png',
        location: 'تهران',
        type: 'تمام‌وقت',
        salary: '۱۰-۱۵ میلیون',
        skills: ['Angular', 'TypeScript', 'RxJS'],
        match: 0,
        saved: false,
        tags: ['Angular', 'فرانت‌اند', 'TypeScript', 'تهران'],
        level: 'متوسط',
        remote: false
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
        match: 0,
        saved: false,
        tags: ['Angular', 'فرانت‌اند', 'NgRx', 'اصفهان'],
        level: 'پیشرفته',
        remote: true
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
        match: 0,
        saved: false,
        tags: ['React', 'فرانت‌اند', 'Next.js', 'تهران'],
        level: 'متوسط',
        remote: false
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
        match: 0,
        saved: false,
        tags: ['Angular', 'Node.js', 'فول استک', 'تهران'],
        level: 'پیشرفته',
        remote: false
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
        match: 0,
        saved: false,
        tags: ['React', 'TypeScript', 'فرانت‌اند', 'تهران'],
        level: 'متوسط',
        remote: false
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
        match: 0,
        saved: false,
        tags: ['Angular', 'فرانت‌اند', 'RxJS', 'تهران'],
        level: 'پیشرفته',
        remote: false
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
        match: 0,
        saved: false,
        tags: ['Vue.js', 'فرانت‌اند', 'TypeScript', 'تهران'],
        level: 'متوسط',
        remote: false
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
        match: 0,
        saved: false,
        tags: ['Angular', 'فرانت‌اند', 'TypeScript', 'تهران'],
        level: 'پیشرفته',
        remote: false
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
        match: 0,
        saved: false,
        tags: ['React', 'فرانت‌اند', 'Next.js', 'تهران'],
        level: 'متوسط',
        remote: false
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
        match: 0,
        saved: false,
        tags: ['Angular', 'فرانت‌اند', 'TypeScript', 'مشهد'],
        level: 'مبتدی',
        remote: true
      }
    ];
    
    // محاسبه امتیاز برای هر شغل
    const scoredJobs = allJobs.map(job => {
      let score = 0;
      
      // 1. تطابق مهارت‌ها (۵۰٪ امتیاز)
      const jobSkills = job.skills.map(s => s.toLowerCase());
      const matchingSkills = jobSkills.filter(skill => 
        userSkills.some(userSkill => userSkill.includes(skill) || skill.includes(userSkill))
      );
      const skillScore = (matchingSkills.length / Math.max(jobSkills.length, 1)) * 50;
      score += skillScore;
      
      // 2. تطابق موقعیت مکانی (۲۰٪ امتیاز)
      if (job.location === userLocation) {
        score += 20;
      } else if (job.remote) {
        score += 15;
      }
      
      // 3. تطابق عنوان شغلی (۱۵٪ امتیاز)
      const jobTitle = job.title.toLowerCase();
      if (userRole.includes('فرانت') && jobTitle.includes('فرانت')) {
        score += 15;
      } else if (userRole.includes('angular') && jobTitle.includes('angular')) {
        score += 15;
      } else if (userRole.includes('react') && jobTitle.includes('react')) {
        score += 10;
      }
      
      // 4. سطح تجربه (۱۰٪ امتیاز)
      if (job.level === 'مبتدی' && userExperience < 3) {
        score += 10;
      } else if (job.level === 'متوسط' && userExperience >= 3 && userExperience < 7) {
        score += 10;
      } else if (job.level === 'پیشرفته' && userExperience >= 7) {
        score += 10;
      } else if (job.level === 'پیشرفته' && userExperience >= 5) {
        score += 7;
      }
      
      // 5. تطابق تگ‌ها (۵٪ امتیاز اضافه)
      const tagMatches = job.tags.filter(tag => 
        userSkills.some(skill => tag.toLowerCase().includes(skill)) ||
        userLocation.includes(tag) ||
        userRole.includes(tag.toLowerCase())
      );
      const tagScore = (tagMatches.length / Math.max(job.tags.length, 1)) * 5;
      score += tagScore;
      
      return {
        ...job,
        match: Math.min(Math.round(score), 100)
      };
    });
    
    // مرتب‌سازی بر اساس امتیاز (نزولی) و گرفتن ۵ تای اول
    this.recommendedJobs = scoredJobs
      .sort((a, b) => b.match - a.match)
      .slice(0, 5);
  }

  // ========== توابع لیست ذخیره شده ==========
  saveToJobList(job: Job) {
    job.saved = !job.saved;
    
    // پیدا کردن یا ایجاد لیست مشاغل ذخیره شده
    let jobsList = this.savedLists.find(list => list.type === 'jobs' && list.name === 'شغل‌های ذخیره شده');
    
    if (!jobsList) {
      jobsList = {
        id: Date.now(),
        name: 'شغل‌های ذخیره شده',
        type: 'jobs',
        items: [],
        count: 0
      };
      this.savedLists.push(jobsList);
    }

    if (job.saved) {
      // اضافه کردن به لیست
      jobsList.items.push({
        id: job.id,
        title: job.title,
        company: job.company,
        saved: true
      });
    } else {
      // حذف از لیست
      jobsList.items = jobsList.items.filter(item => 
        !('title' in item) ? true : item.id !== job.id
      );
    }
    
    jobsList.count = jobsList.items.length;
    this.saveListsToStorage();
  }

  saveToCompanyList(company: Company) {
    // پیدا کردن یا ایجاد لیست شرکت‌های ذخیره شده
    let companiesList = this.savedLists.find(list => list.type === 'companies' && list.name === 'شرکت‌های ذخیره شده');
    
    if (!companiesList) {
      companiesList = {
        id: Date.now(),
        name: 'شرکت‌های ذخیره شده',
        type: 'companies',
        items: [],
        count: 0
      };
      this.savedLists.push(companiesList);
    }

    // بررسی وجود شرکت در لیست
    const exists = companiesList.items.some(item => 
      'name' in item && item.id === company.id
    );
    
    if (!exists) {
      companiesList.items.push(company);
      company.saved = true;
    } else {
      companiesList.items = companiesList.items.filter(item => 
        !('name' in item) ? true : item.id !== company.id
      );
      company.saved = false;
    }
    
    companiesList.count = companiesList.items.length;
    this.saveListsToStorage();
  }

  viewSavedList(list: SavedList) {
    this.activeSavedList = list;
    this.showSavedItems = true;
  }

  closeSavedItems() {
    this.showSavedItems = false;
    this.activeSavedList = null;
  }

  removeFromSavedList(item: SavedListItem, list: SavedList) {
    list.items = list.items.filter(i => i.id !== item.id);
    list.count = list.items.length;
    
    // آپدیت وضعیت saved در jobs اصلی
    if (list.type === 'jobs' && 'title' in item) {
      // اینجا باید allJobs رو آپدیت کنی
    }
    
    this.saveListsToStorage();
  }

  private saveListsToStorage() {
    localStorage.setItem('savedLists', JSON.stringify(this.savedLists));
  }

  // ========== توابع ویرایش پروفایل ==========
  toggleEditProfile() {
    if (this.editingMode.profile) {
      // ذخیره تغییرات و محاسبه مجدد پیشنهادات
      this.userProfile = { ...this.tempProfile };
      this.calculateJobRecommendations();
    } else {
      this.tempProfile = { ...this.userProfile };
    }
    this.editingMode.profile = !this.editingMode.profile;
  }

  cancelEditProfile() {
    this.editingMode.profile = false;
    this.tempProfile = { ...this.userProfile };
  }

  updateProfileField(field: string, event: any) {
    (this.tempProfile as any)[field] = event.target.value;
  }

  // ========== توابع ویرایش مهارت‌ها ==========
  addSkill() {
    const newSkill = { name: 'مهارت جدید', level: 'مبتدی', editable: false };
    this.skills.push(newSkill);
    setTimeout(() => {
      this.editSkill(this.skills.length - 1);
    }, 100);
  }

  editSkill(index: number) {
    if (this.editingMode.currentEditSkill !== -1) {
      this.cancelEditSkill();
    }
    
    this.editingMode.currentEditSkill = index;
    this.tempSkill = { 
      name: this.skills[index].name, 
      level: this.skills[index].level 
    };
  }

  saveSkill(index: number) {
    if (this.tempSkill.name.trim()) {
      this.skills[index].name = this.tempSkill.name;
      this.skills[index].level = this.tempSkill.level;
      this.calculateJobRecommendations();
    }
    this.cancelEditSkill();
  }

  cancelEditSkill() {
    this.editingMode.currentEditSkill = -1;
    this.tempSkill = { name: '', level: 'مبتدی' };
  }

  removeSkill(index: number) {
    if (confirm('آیا از حذف این مهارت اطمینان دارید؟')) {
      this.skills.splice(index, 1);
      this.calculateJobRecommendations();
      if (this.editingMode.currentEditSkill === index) {
        this.cancelEditSkill();
      }
    }
  }

  // ========== تابع پیشنهاد مهارت ==========
  addSuggestedSkill(skillName: string) {
    const exists = this.skills.some(s => s.name === skillName);
    if (!exists) {
      this.skills.push({ name: skillName, level: 'مبتدی', editable: false });
      this.calculateJobRecommendations();
    } else {
      alert('این مهارت قبلاً اضافه شده است');
    }
  }

  // ========== رنگ تطابق شغلی ==========
  getMatchColor(percentage: number): string {
    if (percentage >= 80) return 'linear-gradient(135deg, #22c55e, #16a34a)';
    if (percentage >= 60) return 'linear-gradient(135deg, #eab308, #ca8a04)';
    if (percentage >= 40) return 'linear-gradient(135deg, #f97316, #ea580c)';
    return 'linear-gradient(135deg, #ef4444, #dc2626)';
  }

  // ========== ارسال درخواست شغلی ==========
  applyForJob(job: Job) {
    alert(`درخواست شما برای ${job.title} در ${job.company} با موفقیت ارسال شد`);
  }

  // ========== ذخیره/حذف از لیست ==========
  toggleSaveJob(job: Job) {
    this.saveToJobList(job);
  }

  // ========== توابع کمکی برای تشخیص نوع آیتم ==========
  isJobItem(item: SavedListItem): item is SavedJobItem {
    return (item as SavedJobItem).title !== undefined;
  }

  isCompanyItem(item: SavedListItem): item is SavedCompanyItem {
    return (item as SavedCompanyItem).name !== undefined;
  }
}