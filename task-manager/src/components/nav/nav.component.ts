import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDividerModule } from '@angular/material/divider';
import { AuthService } from '../../app/services/auth.service';
import { NotificationService } from '../../app/services/notification.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatMenuModule, MatTooltipModule, MatDividerModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent implements OnInit {
  @Output() addTask = new EventEmitter<void>();
  @Output() addColumn = new EventEmitter<void>();

  hasNotifications = true; // Mock data for notification badge

  constructor(
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Component initialization
  }

  get isLoggedIn() {
    return this.authService.isLoggedIn();
  }

  get currentUser() {
    return this.authService.currentUser();
  }

  onLogout(): void {
    this.authService.logout();
    this.notificationService.showSuccess('Logged out successfully');
  }

  onLogin(): void {
    this.router.navigate(['/login']);
  }

  onSignup(): void {
    this.router.navigate(['/signup']);
  }

  onAddTask(): void {
    this.addTask.emit();
  }

  onAddColumn(): void {
    this.addColumn.emit();
  }

  onProfileClick(): void {
    this.notificationService.showInfo('Profile page coming soon!');
  }

  onNotificationsClick(): void {
    this.notificationService.showInfo('Notifications panel coming soon!');
  }
}