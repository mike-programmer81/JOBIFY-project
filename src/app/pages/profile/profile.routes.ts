import { Routes } from '@angular/router';
import { ProfileComponent } from './profile.component';

export const PROFILE_ROUTES: Routes = [
  {
    path: '',
    component: ProfileComponent,
    title: 'پروفایل کاربری | JOBIFY'
  },
  {
    path: 'edit',
    loadComponent: () => import('./profile-edit.component').then(m => m.ProfileEditComponent),
    title: 'ویرایش پروفایل | JOBIFY'
  }
];