import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { AuthService } from '../../../core/services/auth.service';
import { selectUser, selectIsLoggedIn } from '../../../store/auth/auth.selectors';
import { selectCartCount } from '../../../store/cart/cart.selectors';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <header>
      <a routerLink="/" class="logo">MyShop</a>

      <nav>
        <a routerLink="/">Catalogue</a>
        <a routerLink="/cart" class="cart-link">
          Panier
          <span class="badge" *ngIf="(cartCount$ | async) as count">{{ count }}</span>
        </a>

        <ng-container *ngIf="isLoggedIn$ | async; else guestLinks">
          <a routerLink="/orders">Mes commandes</a>
          <a routerLink="/admin" *ngIf="(user$ | async)?.role === 'admin'">Admin</a>
          <button (click)="logout()">Déconnexion</button>
        </ng-container>

        <ng-template #guestLinks>
          <a routerLink="/auth/login">Connexion</a>
          <a routerLink="/auth/register">Inscription</a>
        </ng-template>
      </nav>
    </header>
  `,
})
export class HeaderComponent {
  private store   = inject(Store);
  private auth    = inject(AuthService);

  user$       = this.store.select(selectUser);
  isLoggedIn$ = this.store.select(selectIsLoggedIn);
  cartCount$  = this.store.select(selectCartCount);

  logout() {
    this.auth.logout().subscribe();
  }
}