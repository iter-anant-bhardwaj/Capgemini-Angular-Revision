import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthFacade } from './core/state/auth/auth.facade';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class App implements OnInit {
  private authFacade = inject(AuthFacade);

  ngOnInit(): void {
    // Attempt auto-login when the application boots up
    this.authFacade.autoLogin();
  }
}
