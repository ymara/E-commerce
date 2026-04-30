import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/catologue/catalogue').then(m => m.CatalogueComponent),
  },
  // {
  //   path: 'products/:slug',
  //   loadComponent: () => import('./features/catalogue/product-detail').then(m => m.ProductDetailComponent),
  // },
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent),
  },
  // {
  //   path: 'auth/register',
  //   loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent),
  // },
  {
    path: 'cart',
    loadComponent: () => import('./features/cart/cart').then(m => m.CartComponent),
  },
  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () => import('./features/checkout/checkout').then(m => m.CheckoutComponent),
  },
  // {
  //   path: 'orders',
  //   canActivate: [authGuard],
  //   loadComponent: () => import('./features/orders').then(m => m.OrdersComponent),
  // },
  {
    path: 'admin',
    canActivate: [authGuard, adminGuard],
    loadComponent: () => import('./features/admin/admin').then(m => m.AdminComponent),
  },
  { path: '**', redirectTo: '' },
];