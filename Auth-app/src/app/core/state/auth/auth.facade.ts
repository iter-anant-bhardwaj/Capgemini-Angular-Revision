import { Injectable, inject } from '@angular/core';
import { Store } from '@ngrx/store';
import * as AuthActions from './auth.actions';
import * as AuthSelectors from './auth.selectors';

@Injectable({
  providedIn: 'root'
})
export class AuthFacade {
  private store = inject(Store);

  token$ = this.store.select(AuthSelectors.selectToken);
  user$ = this.store.select(AuthSelectors.selectUser);
  isAuthenticated$ = this.store.select(AuthSelectors.selectIsAuthenticated);
  loading$ = this.store.select(AuthSelectors.selectLoading);
  error$ = this.store.select(AuthSelectors.selectError);
  role$ = this.store.select(AuthSelectors.selectUserRole);
  isAdmin$ = this.store.select(AuthSelectors.selectIsAdmin);

  login(email: string, password: string): void {
    this.store.dispatch(AuthActions.login({ email, password }));
  }

  autoLogin(): void {
    this.store.dispatch(AuthActions.autoLogin());
  }

  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }
}
