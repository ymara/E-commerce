import { createSelector, createFeatureSelector } from '@ngrx/store';
import { AuthState } from './auth.reducer';

const selectAuthState = createFeatureSelector<AuthState>('auth');

export const selectUser  = createSelector(selectAuthState, s => s.user);
export const selectToken = createSelector(selectAuthState, s => s.token);
export const selectIsAdmin = createSelector(selectAuthState, s => s.user?.role === 'admin');
export const selectIsLoggedIn = createSelector(selectAuthState, s => !!s.token);