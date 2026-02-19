import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="login-container">
      <div class="login-card">
        <h1>JOBIFY</h1>
        <h2>ورود به حساب کاربری</h2>
        
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <div class="form-group">
            <label>ایمیل</label>
            <input 
              type="email" 
              [(ngModel)]="credentials.email" 
              name="email"
              required
              #email="ngModel">
          </div>

          <div class="form-group">
            <label>رمز عبور</label>
            <input 
              type="password" 
              [(ngModel)]="credentials.password" 
              name="password"
              required
              #password="ngModel">
          </div>

          <button type="submit" [disabled]="loginForm.invalid">
            ورود
          </button>

          <p class="register-link">
            حساب کاربری ندارید؟
            <a routerLink="/register">ثبت‌نام کنید</a>
          </p>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-container {
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .login-card {
      background: white;
      padding: 3rem;
      border-radius: 10px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.1);
      width: 100%;
      max-width: 400px;
    }
    h1 {
      text-align: center;
      color: #764ba2;
      margin-bottom: 0.5rem;
    }
    h2 {
      text-align: center;
      color: #333;
      margin-bottom: 2rem;
    }
    .form-group {
      margin-bottom: 1.5rem;
    }
    label {
      display: block;
      margin-bottom: 0.5rem;
      color: #555;
    }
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
      font-size: 1.1rem;
    }
    button:disabled {
      background: #ccc;
    }
    .register-link {
      text-align: center;
      margin-top: 1rem;
    }
    a {
      color: #764ba2;
      text-decoration: none;
    }
  `]
})
export class LoginComponent {
  credentials = {
    email: '',
    password: ''
  };

  constructor(private router: Router) {}

  onSubmit() {
    // منطق ورود
    console.log('ورود:', this.credentials);
    
    // بعد از لاگین موفق به داشبورد بروید
    this.router.navigate(['/dashboard']);
  }
}