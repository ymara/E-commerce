import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectCartItems, selectCartTotal } from '../../store/cart/cart.selectors';
import { removeFromCart, updateQuantity, clearCart } from '../../store/cart/cart.actions';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="cart">
      <h2>Mon panier</h2>

      <div *ngIf="(items$ | async)?.length === 0" class="empty">
        <p>Votre panier est vide.</p>
        <a routerLink="/">Continuer mes achats</a>
      </div>

      <div *ngFor="let item of items$ | async" class="cart-item">
        <img [src]="item.product.main_image?.url || 'assets/placeholder.png'" [alt]="item.product.name" />
        <div class="info">
          <h4>{{ item.product.name }}</h4>
          <p>{{ item.product.price | currency:'EUR' }}</p>
        </div>
        <div class="qty">
          <button (click)="decrease(item.product.id, item.quantity)">-</button>
          <span>{{ item.quantity }}</span>
          <button (click)="increase(item.product.id, item.quantity)">+</button>
        </div>
        <span class="subtotal">{{ (item.product.price * item.quantity) | currency:'EUR' }}</span>
        <button class="remove" (click)="remove(item.product.id)">Supprimer</button>
      </div>

      <div class="cart-footer" *ngIf="(items$ | async)?.length">
        <strong>Total : {{ total$ | async | currency:'EUR' }}</strong>
        <a routerLink="/checkout" class="btn-checkout">Passer la commande</a>
      </div>
    </div>
  `,
})
export class CartComponent {
  private store = inject(Store);

  items$ = this.store.select(selectCartItems);
  total$ = this.store.select(selectCartTotal);

  remove(productId: number) {
    this.store.dispatch(removeFromCart({ productId }));
  }

  decrease(productId: number, qty: number) {
    if (qty > 1) this.store.dispatch(updateQuantity({ productId, quantity: qty - 1 }));
    else this.store.dispatch(removeFromCart({ productId }));
  }

  increase(productId: number, qty: number) {
    this.store.dispatch(updateQuantity({ productId, quantity: qty + 1 }));
  }
}