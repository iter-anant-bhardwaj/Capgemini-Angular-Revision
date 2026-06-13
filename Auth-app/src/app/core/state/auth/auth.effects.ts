import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { AuthService } from '../../auth/auth.service';
import * as AuthActions from './auth.actions';
import { catchError, map, mergeMap, tap, filter } from 'rxjs/operators';
import { of } from 'rxjs';
import { Router } from '@angular/router';

@Injectable()
export class AuthEffects {
  private actions$ = inject(Actions);
  private authService = inject(AuthService);
  private router = inject(Router);

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      mergeMap(({ email, password }) =>
        this.authService.login({ email, password }).pipe(
          map((response) => AuthActions.loginSuccess({ token: response.access_token })),
          catchError((err) =>
            of(
              AuthActions.loginFailure({
                error: err.error?.message || 'Login failed. Please check your credentials.'
              })
            )
          )
        )
      )
    )
  );

  loginSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loginSuccess),
      tap(({ token }) => {
        localStorage.setItem('token', token);
      }),
      map(() => AuthActions.loadProfile())
    )
  );

  loadProfile$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadProfile),
      mergeMap(() =>
        this.authService.getProfile().pipe(
          map((user) => AuthActions.loadProfileSuccess({ user })),
          catchError((err) =>
            of(
              AuthActions.loadProfileFailure({
                error: err.error?.message || 'Failed to load user profile.'
              })
            )
          )
        )
      )
    )
  );

  loadProfileSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loadProfileSuccess),
        tap(({ user }) => {
          localStorage.setItem('user', JSON.stringify(user));
          if (user.role === 'admin') {
            this.router.navigate(['/admin']);
          } else {
            this.router.navigate(['/user']);
          }
        })
      ),
    { dispatch: false }
  );

  loadProfileFailure$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadProfileFailure),
      map(() => AuthActions.logout())
    )
  );

  autoLogin$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.autoLogin),
      map(() => localStorage.getItem('token')),
      filter((token): token is string => !!token),
      map((token) => AuthActions.loginSuccess({ token }))
    )
  );

  logout$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logout),
        tap(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          this.router.navigate(['/login']);
        })
      ),
    { dispatch: false }
  );
}
