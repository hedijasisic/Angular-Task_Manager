import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../auth';
import { ConfirmDialog } from '../confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, ConfirmDialog],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.scss'
})
export class NavBar {
  showLogoutConfirm = false;
  constructor(
    protected authService: AuthService,
    private router: Router
  ) {}

  onLogoutClick() : void {
    this.showLogoutConfirm = true;
  }

  onConfirmLogout() : void {
    this.authService.logout();
    this.router.navigate(['/login']);
    this.showLogoutConfirm = false;
  }

  onCancelLogout(): void {
    this.showLogoutConfirm = false;
  }
}