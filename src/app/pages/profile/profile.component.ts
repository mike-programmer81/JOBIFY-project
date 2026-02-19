import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="profile-container">
      <!-- هدر پروفایل -->
      <div class="profile-header">
        <div class="profile-cover">
          <div class="profile-avatar">
            <img src="https://ui-avatars.com/api/?name=کاربر&size=150&background=764ba2&color=fff" alt="avatar">
            <button class="edit-avatar">
              <span>✏️</span>
            </button>
          </div>
          <h1>{{ user.name || 'کاربر JOBIFY' }}</h1>
          <p class="user-title">{{ user.jobTitle || 'توسعه‌دهنده وب' }}</p>
        </div>
      </div>

      <!-- محتوای پروفایل -->
      <div class="profile-content">
        <!-- منوی پروفایل -->
        <div class="profile-sidebar">
          <div class="sidebar-menu">
            <a [class.active]="activeTab === 'info'" (click)="setActiveTab('info')">
              <span class="icon">👤</span>
              اطلاعات شخصی
            </a>
            <a [class.active]="activeTab === 'skills'" (click)="setActiveTab('skills')">
              <span class="icon">💪</span>
              مهارت‌ها
            </a>
            <a [class.active]="activeTab === 'experience'" (click)="setActiveTab('experience')">
              <span class="icon">💼</span>
              سوابق شغلی
            </a>
            <a [class.active]="activeTab === 'education'" (click)="setActiveTab('education')">
              <span class="icon">📚</span>
              تحصیلات
            </a>
            <a [class.active]="activeTab === 'settings'" (click)="setActiveTab('settings')">
              <span class="icon">⚙️</span>
              تنظیمات
            </a>
          </div>
          <button class="btn-view-resume" (click)="viewResume()">
            📄 مشاهده رزومه
          </button>
        </div>

        <!-- محتوای تب‌ها -->
        <div class="profile-main">
          <!-- تب اطلاعات شخصی -->
          <div *ngIf="activeTab === 'info'" class="tab-content">
            <div class="section-header">
              <h2>اطلاعات شخصی</h2>
              <button class="btn-edit" (click)="editInfo()">ویرایش</button>
            </div>
            
            <div class="info-grid">
              <div class="info-item">
                <label>نام کامل</label>
                <p>{{ user.name || '—' }}</p>
              </div>
              <div class="info-item">
                <label>ایمیل</label>
                <p>{{ user.email || '—' }}</p>
              </div>
              <div class="info-item">
                <label>شماره تماس</label>
                <p>{{ user.phone || '—' }}</p>
              </div>
              <div class="info-item">
                <label>موقعیت مکانی</label>
                <p>{{ user.location || '—' }}</p>
              </div>
              <div class="info-item">
                <label>سابقه کار</label>
                <p>{{ user.experience || '0' }} سال</p>
              </div>
              <div class="info-item">
                <label>آخرین مدرک</label>
                <p>{{ user.education || '—' }}</p>
              </div>
            </div>

            <div class="bio-section">
              <h3>درباره من</h3>
              <p>{{ user.bio || 'توضیحاتی درباره خودتان وارد نکرده‌اید.' }}</p>
            </div>
          </div>

          <!-- تب مهارت‌ها -->
          <div *ngIf="activeTab === 'skills'" class="tab-content">
            <div class="section-header">
              <h2>مهارت‌های من</h2>
              <button class="btn-add" (click)="addSkill()">+ افزودن مهارت</button>
            </div>

            <div class="skills-list">
              <div *ngFor="let skill of user.skills; let i = index" class="skill-item">
                <div class="skill-info">
                  <span class="skill-name">{{ skill.name }}</span>
                  <span class="skill-level" [class]="'level-' + skill.level">
                    {{ skill.level }}
                  </span>
                </div>
                <div class="skill-actions">
                  <button (click)="editSkill(i)" class="btn-icon">✏️</button>
                  <button (click)="removeSkill(i)" class="btn-icon">🗑️</button>
                </div>
              </div>
              <div *ngIf="!user.skills?.length" class="empty-state">
                <p>هنوز مهارتی اضافه نکرده‌اید.</p>
              </div>
            </div>
          </div>

          <!-- تب سوابق شغلی -->
          <div *ngIf="activeTab === 'experience'" class="tab-content">
            <div class="section-header">
              <h2>سوابق شغلی</h2>
              <button class="btn-add" (click)="addExperience()">+ افزودن سابقه</button>
            </div>

            <div class="timeline">
              <div *ngFor="let exp of user.experiences" class="timeline-item">
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                  <div class="timeline-header">
                    <h3>{{ exp.position }}</h3>
                    <span class="company">{{ exp.company }}</span>
                    <span class="date">{{ exp.startDate }} - {{ exp.endDate || 'اکنون' }}</span>
                  </div>
                  <p>{{ exp.description }}</p>
                  <div class="timeline-actions">
                    <button (click)="editExperience(exp)">✏️ ویرایش</button>
                    <button (click)="deleteExperience(exp)">🗑️ حذف</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- سایر تب‌ها -->
          <div *ngIf="activeTab === 'settings'" class="tab-content">
            <div class="section-header">
              <h2>تنظیمات حساب کاربری</h2>
            </div>
            
            <div class="settings-section">
              <h3>تغییر رمز عبور</h3>
              <div class="form-group">
                <label>رمز عبور فعلی</label>
                <input type="password" [(ngModel)]="passwordData.current" placeholder="••••••••">
              </div>
              <div class="form-group">
                <label>رمز عبور جدید</label>
                <input type="password" [(ngModel)]="passwordData.new" placeholder="••••••••">
              </div>
              <div class="form-group">
                <label>تکرار رمز عبور جدید</label>
                <input type="password" [(ngModel)]="passwordData.confirm" placeholder="••••••••">
              </div>
              <button class="btn-save" (click)="changePassword()">تغییر رمز عبور</button>
            </div>

            <div class="settings-section danger">
              <h3>حذف حساب کاربری</h3>
              <p>با حذف حساب کاربری، تمام اطلاعات شما از بین خواهد رفت.</p>
              <button class="btn-delete" (click)="deleteAccount()">حذف حساب کاربری</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .profile-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 20px;
    }

    .profile-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      border-radius: 15px;
      margin-bottom: 30px;
      color: white;
      position: relative;
    }

    .profile-cover {
      padding: 40px;
      text-align: center;
    }

    .profile-avatar {
      position: relative;
      display: inline-block;
    }

    .profile-avatar img {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      border: 5px solid white;
    }

    .edit-avatar {
      position: absolute;
      bottom: 10px;
      right: 10px;
      background: white;
      border: none;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      cursor: pointer;
    }

    .profile-content {
      display: flex;
      gap: 30px;
    }

    .profile-sidebar {
      flex: 1;
      min-width: 250px;
    }

    .sidebar-menu {
      background: white;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .sidebar-menu a {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 15px;
      border-radius: 8px;
      color: #666;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.3s;
    }

    .sidebar-menu a:hover,
    .sidebar-menu a.active {
      background: #764ba2;
      color: white;
    }

    .profile-main {
      flex: 3;
      background: white;
      border-radius: 10px;
      padding: 30px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .info-item label {
      display: block;
      color: #999;
      font-size: 0.9rem;
      margin-bottom: 5px;
    }

    .info-item p {
      color: #333;
      font-size: 1.1rem;
      font-weight: 500;
    }

    .skills-list {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .skill-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 8px;
    }

    .skill-level {
      padding: 3px 10px;
      border-radius: 15px;
      font-size: 0.85rem;
    }

    .level-مبتدی { background: #ffd70020; color: #b8860b; }
    .level-متوسط { background: #87ceeb20; color: #4682b4; }
    .level-حرفه‌ای { background: #32cd3220; color: #228b22; }

    .btn-edit, .btn-add {
      padding: 8px 20px;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }

    .btn-add {
      background: #764ba2;
      color: white;
    }

    .btn-view-resume {
      width: 100%;
      margin-top: 20px;
      padding: 12px;
      background: #4CAF50;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }

    .timeline {
      position: relative;
      padding-right: 30px;
    }

    .timeline::before {
      content: '';
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 2px;
      background: #e0e0e0;
    }

    .timeline-item {
      position: relative;
      padding-right: 30px;
      margin-bottom: 30px;
    }

    .timeline-dot {
      position: absolute;
      right: -6px;
      top: 0;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #764ba2;
    }

    .settings-section {
      margin-bottom: 40px;
      padding: 20px;
      background: #f8f9fa;
      border-radius: 10px;
    }

    .settings-section.danger {
      border: 1px solid #ff4444;
    }

    .btn-delete {
      background: #ff4444;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 5px;
      cursor: pointer;
    }

    @media (max-width: 768px) {
      .profile-content {
        flex-direction: column;
      }
    }
  `]
})
export class ProfileComponent implements OnInit {
  activeTab: string = 'info';
  
  user: any = {
    name: 'علی محمدی',
    email: 'ali.mohammadi@email.com',
    phone: '09123456789',
    location: 'تهران، ایران',
    experience: 5,
    education: 'کارشناسی ارشد نرم‌افزار',
    jobTitle: 'توسعه‌دهنده ارشد فرانت‌اند',
    bio: 'توسعه‌دهنده فرانت‌اند با ۵ سال سابقه کار در شرکت‌های معتبر. علاقه‌مند به Angular و React.',
    skills: [
      { name: 'Angular', level: 'حرفه‌ای' },
      { name: 'TypeScript', level: 'حرفه‌ای' },
      { name: 'JavaScript', level: 'متوسط' },
      { name: 'HTML/CSS', level: 'حرفه‌ای' }
    ],
    experiences: [
      {
        position: 'توسعه‌دهنده ارشد فرانت‌اند',
        company: 'شرکت فناوری داده',
        startDate: '1400',
        endDate: 'اکنون',
        description: 'طراحی و پیاده‌سازی داشبورد مدیریت با Angular'
      }
    ]
  };

  passwordData = {
    current: '',
    new: '',
    confirm: ''
  };

  ngOnInit() {
    // اینجا می‌توانید اطلاعات کاربر را از سرویس بگیرید
    this.loadUserProfile();
  }

  loadUserProfile() {
    // دریافت اطلاعات از API
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }

  editInfo() {
    console.log('ویرایش اطلاعات');
  }

  addSkill() {
    this.user.skills.push({ name: '', level: 'مبتدی' });
  }

  editSkill(index: number) {
    console.log('ویرایش مهارت', index);
  }

  removeSkill(index: number) {
    this.user.skills.splice(index, 1);
  }

  addExperience() {
    console.log('افزودن سابقه شغلی');
  }

  editExperience(exp: any) {
    console.log('ویرایش سابقه', exp);
  }

  deleteExperience(exp: any) {
    const index = this.user.experiences.indexOf(exp);
    if (index > -1) {
      this.user.experiences.splice(index, 1);
    }
  }

  viewResume() {
    window.open('/resume', '_blank');
  }

  changePassword() {
    if (this.passwordData.new !== this.passwordData.confirm) {
      alert('رمز عبور جدید و تکرار آن مطابقت ندارند!');
      return;
    }
    console.log('تغییر رمز عبور');
  }

  deleteAccount() {
    if (confirm('آیا از حذف حساب کاربری خود اطمینان دارید؟')) {
      console.log('حذف حساب');
    }
  }
}