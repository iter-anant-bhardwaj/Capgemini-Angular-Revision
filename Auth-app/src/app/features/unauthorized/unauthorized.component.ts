import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthFacade } from '../../core/state/auth/auth.facade';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './unauthorized.component.html',
  styleUrls: ['./unauthorized.component.css']
})
export class UnauthorizedComponent {
  private authFacade = inject(AuthFacade);
  private router = inject(Router);

  user$ = this.authFacade.user$;

  goHome(): void {
    this.user$.pipe(take(1)).subscribe((user) => {
      if (user) {
        if (user.role === 'admin') {
          this.router.navigate(['/admin']);
        } else {
          this.router.navigate(['/user']);
        }
      } else {
        this.router.navigate(['/login']);
      }
    });
  }
}
