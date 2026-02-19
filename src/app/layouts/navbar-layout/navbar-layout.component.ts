import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
 templateUrl: './navbar-layout.component.html',
  styleUrls: ["./navbar-layout.component.css"]
})
export class NavbarComponent {
  logout() {
    // منطق خروج از حساب
    localStorage.removeItem('token');
    window.location.href = '/login';
  }
}