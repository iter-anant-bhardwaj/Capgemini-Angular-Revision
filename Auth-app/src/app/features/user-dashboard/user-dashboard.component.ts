import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthFacade } from '../../core/state/auth/auth.facade';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent {
  private authFacade = inject(AuthFacade);
  user$ = this.authFacade.user$;

  // Simulated User Data for premium appearance
  recentActivities = [
    { id: 1, action: 'Profile settings updated', date: 'Today, 2:40 PM', type: 'info' },
    { id: 2, action: 'Logged in from browser Chrome (Win 11)', date: 'Today, 10:15 AM', type: 'security' },
    { id: 3, action: 'Purchased Classic Leather Sneakers', date: 'Yesterday, 4:20 PM', type: 'purchase' }
  ];

  savedItems = [
    { name: 'Classic Leather Sneakers', price: '$89.00', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=150&auto=format&fit=crop&q=60' },
    { name: 'Minimalist Gold Watch', price: '$149.00', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=150&auto=format&fit=crop&q=60' }
  ];

  onLogout(): void {
    this.authFacade.logout();
  }
}
