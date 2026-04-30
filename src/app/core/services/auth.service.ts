import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { tap } from 'rxjs/operators';

import { loginSuccess, logout } from '../../store/auth/auth.actions';
import { environment } from '../../environments/environment';
import { AuthResponse } from '../models/user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private store = inject(Store);
  private api = `${environment.apiUrl}/auth`;

  register(data: { name: string; email: string; password: string; password_confirmation: string }) {
    return this.http.post<AuthResponse>(`${this.api}/register`, data).pipe(
      tap(res => this.store.dispatch(loginSuccess({ user: res.user, token: res.token })))
    );
  }

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.api}/login`, { email, password }).pipe(
      tap(res => this.store.dispatch(loginSuccess({ user: res.user, token: res.token })))
    );
  }

  logout() {
    return this.http.post(`${this.api}/logout`, {}).pipe(
      tap(() => this.store.dispatch(logout()))
    );
  }

  me() {
    return this.http.get(`${this.api}/me`);
  }
}