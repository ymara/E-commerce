import { createReducer, on } from '@ngrx/store';

import { loginSuccess, logout } from './auth.actions';
import { User } from '../../core/models/user';

export interface AuthState {
  user: User | null;
  token: string | null;
}

const stored = localStorage.getItem('auth');
const initial: AuthState = stored ? JSON.parse(stored) : { user: null, token: null };

export const authReducer = createReducer(
  initial,
  on(loginSuccess, (_, { user, token }) => {
    const state = { user, token };
    localStorage.setItem('auth', JSON.stringify(state));
    return state;
  }),
  on(logout, () => {
    localStorage.removeItem('auth');
    return { user: null, token: null };
  })
);