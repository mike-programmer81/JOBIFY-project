import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User, Skill } from '../models/user.model';
import { FormsModule } from '@angular/forms'; 
@Component({
  selector: 'app-user-profile',
   standalone: true, 
  imports: [CommonModule, FormsModule], 
  template: `
    <div class="profile-card">
      <h2>پروفایل من</h2>
      <div>
        <label>نام:</label>
        <input [(ngModel)]="user.name" placeholder="نام خود را وارد کنید">
      </div>
      <div>
        <h3>مهارت‌های شما:</h3>
        <div *ngFor="let skill of user.skills; let i = index">
          <input [(ngModel)]="skill.name" placeholder="نام مهارت">
          <select [(ngModel)]="skill.level">
            <option value="مبتدی">مبتدی</option>
            <option value="متوسط">متوسط</option>
            <option value="حرفه‌ای">حرفه‌ای</option>
          </select>
          <button (click)="removeSkill(i)">حذف</button>
        </div>
        <button (click)="addSkill()">+ افزودن مهارت جدید</button>
      </div>
      <button (click)="saveProfile()">ذخیره پروفایل</button>
    </div>
  `
})
export class UserProfileComponent {
  user: User = {
    id: 1,
    name: '',
    email: '',
    skills: [{ name: 'Angular', level: 'متوسط' }], // مهارت پیش‌فرض
    experience: 2,
    preferredJobTypes: ['تمام‌وقت']
  };

  addSkill() {
    this.user.skills.push({ name: '', level: 'مبتدی' });
  }

  removeSkill(index: number) {
    this.user.skills.splice(index, 1);
  }

  saveProfile() {
    console.log('پروفایل ذخیره شد:', this.user);
    // در اینجا می‌توان اطلاعات را به یک سرویس واقعی ارسال کرد
  }
}