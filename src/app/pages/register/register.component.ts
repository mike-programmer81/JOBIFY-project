import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="register-container">
      <div class="register-card">
        <h1>JOBIFY</h1>
        <h2>ثبت‌نام در سایت</h2>
        
        <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
          <div class="form-group">
            <label>نام و نام خانوادگی</label>
            <input type="text" [(ngModel)]="user.fullName" name="fullName" required>
          </div>

          <div class="form-group">
            <label>ایمیل</label>
            <input type="email" [(ngModel)]="user.email" name="email" required>
          </div>

          <div class="form-group">
            <label>رمز عبور</label>
            <input type="password" [(ngModel)]="user.password" name="password" required>
          </div>

          <button type="submit">ثبت‌نام</button>

          <p class="login-link">
            قبلاً ثبت‌نام کرده‌اید؟
            <a routerLink="/login">وارد شوید</a>
          </p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .register-container {
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 2rem;
    }
    .register-card {
      background: white;
      padding: 3rem;
      border-radius: 10px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 500px;
    }
    h1 { text-align: center; color: #764ba2; }
    h2 { text-align: center; color: #333; margin-bottom: 2rem; }
    .form-group { margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: 0.5rem; color: #555; }
    input { 
      width: 100%; 
      padding: 0.75rem; 
      border: 1px solid #ddd; 
      border-radius: 4px; 
    }
    button { 
      width: 100%; 
      padding: 1rem; 
      background: #764ba2; 
      color: white; 
      border: none; 
      border-radius: 4px; 
      cursor: pointer; 
    }
  `]
})
export class RegisterComponent {
  user = {
    fullName: '',
    email: '',
    password: ''
  };

  constructor(private router: Router) {}

  onSubmit() {
    console.log('ثبت‌نام:', this.user);
    this.router.navigate(['/login']);
  }
}