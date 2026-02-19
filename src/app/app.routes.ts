import { Routes } from '@angular/router';
import { NavbarComponent } from './layouts/navbar-layout/navbar-layout.component';

export const routes: Routes = [
  // مسیر پیش‌فرض - ریدایرکت به login
  { path: '', pathMatch: 'full', redirectTo: 'login' },

  // LOGIN PAGE - مستقل (بدون نوار)
  {
    path: 'login',
    loadChildren: () =>
      import('./pages/login/login.routes').then(m => m.LOGIN_ROUTES)
  },

  // REGISTER PAGE - مستقل (بدون نوار)
  {
    path: 'register',
    loadChildren: () =>
      import('./pages/register/register.routes').then(m => m.REGISTER_ROUTES)
  },

  // MAIN LAYOUT - با نوار navigation
  {
    path: '',
    component: NavbarComponent,
    children: [
      // داشبورد اصلی کاربر
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./pages/dashboard/dashboard.routes').then(c => c.DASHBOARD_ROUTES)
      },
      
      // پروفایل کاربر
      {
        path: 'profile',
        loadChildren: () =>
          import('./pages/profile/profile.routes').then(c => c.PROFILE_ROUTES)
      },
      
      // ویرایش پروفایل
      {
        path: 'profile/edit',
        loadChildren: () =>
          import('./pages/profile/profile.routes').then(c => c.PROFILE_ROUTES)
      },

      // لیست مشاغل
      {
        path: 'jobs',
        loadChildren: () =>
          import('./pages/jobs/jobs.routes').then(c => c.JOBS_ROUTES)
      },
      
      // **صفحه جدید: همه مشاغل (All Jobs)**
      {
        path: 'jobs/all',
        loadChildren: () =>
          import('./pages/all-jobs/all-jobs.routes').then(c => c.ALL_JOBS_ROUTES)
      },
    ],
  } 
];