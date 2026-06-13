import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthFacade } from '../../core/state/auth/auth.facade';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
  private authFacade = inject(AuthFacade);
  user$ = this.authFacade.user$;

  // Simulated Admin Operations Metrics
  metrics = [
    { title: 'System Status', value: 'Operational', trend: '99.98% Uptime', status: 'success' },
    { title: 'Total Registered Users', value: '1,482', trend: '+14% this month', status: 'info' },
    { title: 'API Request Load', value: '42.8k / min', trend: 'Normal Capacity', status: 'warning' }
  ];

  securityLogs = [
    { event: 'User "john@mail.com" successfully logged in', time: '5 mins ago', level: 'info' },
    { event: 'Failed login attempt from IP 192.168.1.104', time: '14 mins ago', level: 'warning' },
    { event: 'System Config Modified by "admin@mail.com"', time: '42 mins ago', level: 'critical' },
    { event: 'API Token Auto-Rotated', time: '1 hour ago', level: 'info' }
  ];

  onLogout(): void {
    this.authFacade.logout();
  }
}
