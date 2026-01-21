import { Injectable } from '@angular/core';
import { LoginRequest, LoginResponse } from '../models/login.model';
import { Observable, of, tap, throwError } from 'rxjs';
import { delay } from 'rxjs';
import { LOGIN_MOCK_DATA } from '../data/login/login.data';
import { AuthStore } from '../stores/auth.store';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private authStore: AuthStore) {}

  login(payload: LoginRequest): Observable<LoginResponse> {
    if (payload.email === 'a@gmail.com' && payload.password === '123456') {
      return of(LOGIN_MOCK_DATA).pipe(
        delay(1000),
        tap((res) => {
          this.authStore.setToken(res.accessToken);
        }),
      );
    }

    return throwError(() => new Error('Invalid Credentials')).pipe(delay(1000));
  }

  logout() {
    this.authStore.clear();
  }
}
