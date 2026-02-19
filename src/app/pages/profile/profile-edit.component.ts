import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="profile-edit-container">
      <!-- هدر ویرایش پروفایل -->
      <div class="edit-header">
        <div class="header-content">
          <h1>ویرایش پروفایل</h1>
          <p>اطلاعات شخصی و حرفه‌ای خود را به‌روزرسانی کنید</p>
        </div>
        <div class="header-actions">
          <button class="btn-cancel" (click)="cancel()">
            <span>✖</span> انصراف
          </button>
          <button class="btn-save" (click)="saveProfile()" [disabled]="!isFormValid">
            <span>💾</span> ذخیره تغییرات
          </button>
        </div>
      </div>

      <!-- محتوای اصلی ویرایش -->
      <div class="edit-content">
        <!-- پیشرفت تکمیل پروفایل -->
        <div class="progress-section">
          <div class="progress-header">
            <span class="progress-title">تکمیل پروفایل</span>
            <span class="progress-percentage">{{ profileCompletion }}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" [style.width.%]="profileCompletion"></div>
          </div>
        </div>

        <!-- فرم ویرایش -->
        <form #profileForm="ngForm" class="edit-form">
          <!-- بخش اطلاعات شخصی -->
          <div class="form-section">
            <div class="section-title">
              <span class="section-icon">👤</span>
              <h2>اطلاعات شخصی</h2>
            </div>
            
            <div class="form-row">
              <div class="form-group">
                <label>نام و نام خانوادگی <span class="required">*</span></label>
                <input 
                  type="text" 
                  [(ngModel)]="profile.fullName" 
                  name="fullName"
                  #fullName="ngModel"
                  required
                  placeholder="مثال: علی محمدی">
                <div class="error-message" *ngIf="fullName.invalid && fullName.touched">
                  نام و نام خانوادگی الزامی است
                </div>
              </div>

              <div class="form-group">
                <label>عنوان شغلی</label>
                <input 
                  type="text" 
                  [(ngModel)]="profile.jobTitle" 
                  name="jobTitle"
                  placeholder="مثال: توسعه‌دهنده فرانت‌اند">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>ایمیل <span class="required">*</span></label>
                <input 
                  type="email" 
                  [(ngModel)]="profile.email" 
                  name="email"
                  #email="ngModel"
                  required
                  email
                  placeholder="example@email.com">
                <div class="error-message" *ngIf="email.invalid && email.touched">
                  <span *ngIf="email.errors?.['required']">ایمیل الزامی است</span>
                  <span *ngIf="email.errors?.['email']">ایمیل معتبر وارد کنید</span>
                </div>
              </div>

              <div class="form-group">
                <label>شماره تماس</label>
                <input 
                  type="tel" 
                  [(ngModel)]="profile.phone" 
                  name="phone"
                  placeholder="مثال: ۰۹۱۲۳۴۵۶۷۸۹">
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>موقعیت مکانی</label>
                <select [(ngModel)]="profile.location" name="location">
                  <option value="">انتخاب شهر</option>
                  <option value="تهران">تهران</option>
                  <option value="اصفهان">اصفهان</option>
                  <option value="شیراز">شیراز</option>
                  <option value="مشهد">مشهد</option>
                  <option value="تبریز">تبریز</option>
                  <option value="کرج">کرج</option>
                  <option value="قم">قم</option>
                  <option value="اهواز">اهواز</option>
                  <option value="رشت">رشت</option>
                  <option value="کرمانشاه">کرمانشاه</option>
                </select>
              </div>

              <div class="form-group">
                <label>سابقه کار (سال)</label>
                <input 
                  type="number" 
                  [(ngModel)]="profile.experience" 
                  name="experience"
                  min="0"
                  max="50"
                  placeholder="۰">
              </div>
            </div>
          </div>

          <!-- بخش درباره من -->
          <div class="form-section">
            <div class="section-title">
              <span class="section-icon">📝</span>
              <h2>درباره من</h2>
            </div>
            
            <div class="form-group">
              <label>بیوگرافی کوتاه</label>
              <textarea 
                [(ngModel)]="profile.bio" 
                name="bio"
                rows="4"
                placeholder="درباره خودتان، مهارت‌ها و تجربیاتتان بنویسید..."
                maxlength="500">
              </textarea>
              <div class="char-counter">
                {{ profile.bio?.length || 0 }}/۵۰۰ کاراکتر
              </div>
            </div>
          </div>

          <!-- بخش مهارت‌ها -->
          <div class="form-section">
            <div class="section-title">
              <span class="section-icon">💪</span>
              <h2>مهارت‌ها</h2>
            </div>

            <div class="skills-container">
              <div *ngFor="let skill of profile.skills; let i = index" class="skill-item">
                <div class="skill-inputs">
                  <input 
                    [(ngModel)]="skill.name" 
                    [name]="'skillName' + i"
                    placeholder="نام مهارت"
                    class="skill-name-input">
                  <select [(ngModel)]="skill.level" [name]="'skillLevel' + i" class="skill-level-select">
                    <option value="مبتدی">مبتدی</option>
                    <option value="متوسط">متوسط</option>
                    <option value="حرفه‌ای">حرفه‌ای</option>
                  </select>
                </div>
                <button type="button" class="btn-remove-skill" (click)="removeSkill(i)">
                  🗑️
                </button>
              </div>
              
              <button type="button" class="btn-add-skill" (click)="addSkill()">
                <span>+</span> افزودن مهارت جدید
              </button>
            </div>
          </div>

          <!-- بخش سوابق شغلی -->
          <div class="form-section">
            <div class="section-title">
              <span class="section-icon">💼</span>
              <h2>سوابق شغلی</h2>
            </div>

            <div *ngFor="let exp of profile.experiences; let i = index" class="experience-item">
              <div class="experience-header">
                <h3>تجربه {{ i + 1 }}</h3>
                <button type="button" class="btn-remove" (click)="removeExperience(i)">
                  🗑️ حذف
                </button>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label>عنوان شغلی</label>
                  <input 
                    [(ngModel)]="exp.position" 
                    [name]="'position' + i"
                    placeholder="مثال: توسعه‌دهنده فرانت‌اند">
                </div>
                <div class="form-group">
                  <label>نام شرکت</label>
                  <input 
                    [(ngModel)]="exp.company" 
                    [name]="'company' + i"
                    placeholder="مثال: شرکت فناوری داده">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>تاریخ شروع</label>
                  <input 
                    type="text" 
                    [(ngModel)]="exp.startDate" 
                    [name]="'startDate' + i"
                    placeholder="مثال: ۱۳۹۸">
                </div>
                <div class="form-group">
                  <label>تاریخ پایان</label>
                  <input 
                    type="text" 
                    [(ngModel)]="exp.endDate" 
                    [name]="'endDate' + i"
                    placeholder="مثال: ۱۴۰۲ یا 'اکنون'">
                </div>
              </div>

              <div class="form-group">
                <label>توضیحات</label>
                <textarea 
                  [(ngModel)]="exp.description" 
                  [name]="'description' + i"
                  rows="3"
                  placeholder="مسئولیت‌ها و دستاوردهای خود را بنویسید...">
                </textarea>
              </div>
            </div>

            <button type="button" class="btn-add-experience" (click)="addExperience()">
              <span>+</span> افزودن سابقه شغلی
            </button>
          </div>

          <!-- بخش تحصیلات -->
          <div class="form-section">
            <div class="section-title">
              <span class="section-icon">📚</span>
              <h2>تحصیلات</h2>
            </div>

            <div *ngFor="let edu of profile.education; let i = index" class="education-item">
              <div class="education-header">
                <h3>مدرک {{ i + 1 }}</h3>
                <button type="button" class="btn-remove" (click)="removeEducation(i)">
                  🗑️ حذف
                </button>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>مقطع تحصیلی</label>
                  <select [(ngModel)]="edu.degree" [name]="'degree' + i">
                    <option value="">انتخاب مقطع</option>
                    <option value="دیپلم">دیپلم</option>
                    <option value="کاردانی">کاردانی</option>
                    <option value="کارشناسی">کارشناسی</option>
                    <option value="کارشناسی ارشد">کارشناسی ارشد</option>
                    <option value="دکتری">دکتری</option>
                  </select>
                </div>
                <div class="form-group">
                  <label>رشته تحصیلی</label>
                  <input 
                    [(ngModel)]="edu.field" 
                    [name]="'field' + i"
                    placeholder="مثال: مهندسی نرم‌افزار">
                </div>
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label>دانشگاه</label>
                  <input 
                    [(ngModel)]="edu.university" 
                    [name]="'university' + i"
                    placeholder="نام دانشگاه">
                </div>
                <div class="form-group">
                  <label>سال فارغ‌التحصیلی</label>
                  <input 
                    type="text" 
                    [(ngModel)]="edu.graduationYear" 
                    [name]="'gradYear' + i"
                    placeholder="مثال: ۱۴۰۰">
                </div>
              </div>
            </div>

            <button type="button" class="btn-add-education" (click)="addEducation()">
              <span>+</span> افزودن تحصیلات
            </button>
          </div>
        </form>
      </div>

      <!-- دکمه‌های ثابت پایین صفحه -->
      <div class="edit-footer">
        <button class="btn-cancel-footer" (click)="cancel()">
          ✖ انصراف
        </button>
        <button class="btn-save-footer" (click)="saveProfile()" [disabled]="!isFormValid">
          💾 ذخیره تغییرات
        </button>
      </div>
    </div>
  `,
  styles: [`
    .profile-edit-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .edit-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 15px;
      margin-bottom: 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
    }

    .header-content h1 {
      margin: 0 0 10px 0;
      font-size: 2rem;
    }

    .header-content p {
      margin: 0;
      opacity: 0.9;
    }

    .header-actions {
      display: flex;
      gap: 15px;
    }

    .btn-cancel, .btn-save {
      padding: 12px 25px;
      border: none;
      border-radius: 8px;
      font-size: 1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-cancel {
      background: rgba(255,255,255,0.2);
      color: white;
    }

    .btn-save {
      background: white;
      color: #764ba2;
      font-weight: bold;
    }

    .btn-save:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .progress-section {
      background: white;
      padding: 20px;
      border-radius: 10px;
      margin-bottom: 30px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }

    .progress-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 10px;
    }

    .progress-title {
      font-weight: bold;
      color: #333;
    }

    .progress-percentage {
      color: #764ba2;
      font-weight: bold;
    }

    .progress-bar {
      height: 10px;
      background: #f0f0f0;
      border-radius: 5px;
      overflow: hidden;
    }

    .progress-fill {
      height: 100%;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      transition: width 0.3s;
    }

    .edit-content {
      background: white;
      padding: 30px;
      border-radius: 15px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      margin-bottom: 30px;
    }

    .form-section {
      margin-bottom: 40px;
      padding-bottom: 30px;
      border-bottom: 1px solid #eee;
    }

    .form-section:last-child {
      border-bottom: none;
    }

    .section-title {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 25px;
    }

    .section-icon {
      font-size: 1.8rem;
    }

    .section-title h2 {
      margin: 0;
      color: #333;
      font-size: 1.5rem;
    }

    .form-row {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .form-group {
      flex: 1;
      min-width: 250px;
    }

    label {
      display: block;
      margin-bottom: 8px;
      color: #555;
      font-weight: 500;
    }

    .required {
      color: #ff4444;
    }

    input, select, textarea {
      width: 100%;
      padding: 12px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1rem;
      transition: all 0.3s;
    }

    input:focus, select:focus, textarea:focus {
      border-color: #764ba2;
      outline: none;
    }

    .error-message {
      color: #ff4444;
      font-size: 0.85rem;
      margin-top: 5px;
    }

    .char-counter {
      text-align: left;
      color: #999;
      font-size: 0.85rem;
      margin-top: 5px;
    }

    .skills-container {
      display: flex;
      flex-direction: column;
      gap: 15px;
    }

    .skill-item {
      display: flex;
      gap: 10px;
      align-items: center;
    }

    .skill-inputs {
      flex: 1;
      display: flex;
      gap: 10px;
    }

    .skill-name-input {
      flex: 2;
    }

    .skill-level-select {
      flex: 1;
    }

    .btn-remove-skill {
      width: 40px;
      height: 40px;
      border: none;
      background: #ff4444;
      color: white;
      border-radius: 8px;
      cursor: pointer;
    }

    .btn-add-skill, .btn-add-experience, .btn-add-education {
      margin-top: 15px;
      padding: 12px 20px;
      background: #f0f0f0;
      border: 2px dashed #764ba2;
      color: #764ba2;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
    }

    .experience-item, .education-item {
      background: #f8f9fa;
      padding: 20px;
      border-radius: 10px;
      margin-bottom: 20px;
    }

    .experience-header, .education-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .experience-header h3, .education-header h3 {
      margin: 0;
      color: #764ba2;
    }

    .btn-remove {
      padding: 8px 15px;
      background: #ff4444;
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }

    .edit-footer {
      position: sticky;
      bottom: 20px;
      background: white;
      padding: 20px;
      border-radius: 10px;
      box-shadow: 0 -5px 20px rgba(0,0,0,0.1);
      display: flex;
      justify-content: flex-end;
      gap: 15px;
    }

    .btn-cancel-footer, .btn-save-footer {
      padding: 15px 40px;
      border: none;
      border-radius: 8px;
      font-size: 1.1rem;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .btn-cancel-footer {
      background: #f0f0f0;
      color: #666;
    }

    .btn-save-footer {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      font-weight: bold;
    }

    .btn-save-footer:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .edit-header {
        flex-direction: column;
        gap: 20px;
      }
      
      .header-actions {
        width: 100%;
      }
      
      .btn-cancel, .btn-save {
        flex: 1;
        justify-content: center;
      }
      
      .skill-inputs {
        flex-direction: column;
      }
    }
  `]
})
export class ProfileEditComponent implements OnInit {
  profile: any = {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    experience: 0,
    bio: '',
    skills: [],
    experiences: [],
    education: []
  };

  profileCompletion: number = 0;
  isFormValid: boolean = true;

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadProfileData();
    this.calculateProfileCompletion();
  }

  loadProfileData() {
    // اینجا اطلاعات پروفایل را از سرویس بگیرید
    this.profile = {
      fullName: 'علی محمدی',
      jobTitle: 'توسعه‌دهنده فرانت‌اند',
      email: 'ali.mohammadi@email.com',
      phone: '09123456789',
      location: 'تهران',
      experience: 5,
      bio: 'توسعه‌دهنده فرانت‌اند با ۵ سال سابقه کار در شرکت‌های معتبر. علاقه‌مند به Angular و React.',
      skills: [
        { name: 'Angular', level: 'حرفه‌ای' },
        { name: 'TypeScript', level: 'حرفه‌ای' },
        { name: 'JavaScript', level: 'متوسط' }
      ],
      experiences: [
        {
          position: 'توسعه‌دهنده ارشد فرانت‌اند',
          company: 'شرکت فناوری داده',
          startDate: '۱۴۰۰',
          endDate: 'اکنون',
          description: 'طراحی و پیاده‌سازی داشبورد مدیریت با Angular'
        }
      ],
      education: [
        {
          degree: 'کارشناسی ارشد',
          field: 'مهندسی نرم‌افزار',
          university: 'دانشگاه تهران',
          graduationYear: '۱۴۰۰'
        }
      ]
    };
  }

  calculateProfileCompletion() {
    let total = 0;
    let filled = 0;

    // اطلاعات پایه
    if (this.profile.fullName) filled++;
    if (this.profile.email) filled++;
    if (this.profile.phone) filled++;
    if (this.profile.location) filled++;
    if (this.profile.bio) filled++;
    total += 5;

    // مهارت‌ها
    if (this.profile.skills.length > 0) filled += 2;
    total += 2;

    // سابقه کار
    if (this.profile.experiences.length > 0) filled += 2;
    total += 2;

    // تحصیلات
    if (this.profile.education.length > 0) filled += 1;
    total += 1;

    this.profileCompletion = Math.round((filled / total) * 100);
  }

  addSkill() {
    this.profile.skills.push({ name: '', level: 'مبتدی' });
  }

  removeSkill(index: number) {
    this.profile.skills.splice(index, 1);
    this.calculateProfileCompletion();
  }

  addExperience() {
    this.profile.experiences.push({
      position: '',
      company: '',
      startDate: '',
      endDate: '',
      description: ''
    });
  }

  removeExperience(index: number) {
    this.profile.experiences.splice(index, 1);
    this.calculateProfileCompletion();
  }

  addEducation() {
    this.profile.education.push({
      degree: '',
      field: '',
      university: '',
      graduationYear: ''
    });
  }

  removeEducation(index: number) {
    this.profile.education.splice(index, 1);
    this.calculateProfileCompletion();
  }

  saveProfile() {
    console.log('ذخیره پروفایل:', this.profile);
    // اینجا اطلاعات را به سرویس ارسال کنید
    alert('پروفایل با موفقیت به‌روزرسانی شد!');
    this.router.navigate(['/profile']);
  }

  cancel() {
    this.router.navigate(['/profile']);
  }
}