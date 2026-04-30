import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { take } from 'rxjs/operators';
import { selectCartItems, selectCartTotal } from '../../store/cart/cart.selectors';
import { clearCart } from '../../store/cart/cart.actions';
import { OrderService } from '../../core/services/order.service';
import { PaymentService } from '../../core/services/payment.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="checkout">
      <h2>Finaliser la commande</h2>

      <div class="summary">
        <div *ngFor="let item of items$ | async" class="summary-item">
          <span>{{ item.product.name }} x{{ item.quantity }}</span>
          <span>{{ (item.product.price * item.quantity) | currency:'EUR' }}</span>
        </div>
        <strong>Total : {{ total$ | async | currency:'EUR' }}</strong>
      </div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <textarea formControlName="shipping_address"
          placeholder="Adresse de livraison complète" rows="3"></textarea>

        <div id="card-element"></div>

        <p class="error" *ngIf="error">{{ error }}</p>

        <button type="submit" [disabled]="loading || form.invalid">
          {{ loading ? 'Traitement...' : 'Payer maintenant' }}
        </button>
      </form>
    </div>
  `,
})
export class CheckoutComponent implements OnInit {
  private fb      = inject(FormBuilder);
  private store   = inject(Store);
  private orders  = inject(OrderService);
  private payment = inject(PaymentService);
  private router  = inject(Router);

  items$ = this.store.select(selectCartItems);
  total$ = this.store.select(selectCartTotal);

  form = this.fb.group({
    shipping_address: ['', Validators.required],
  });

  error   = '';
  loading = false;
  private stripe: any;
  private cardElement: any;

  async ngOnInit() {
    this.stripe = await this.payment.getStripe();
    const elements = this.stripe.elements();
    this.cardElement = elements.create('card');
    this.cardElement.mount('#card-element');
  }

  onSubmit() {
    this.loading = true;
    this.items$.pipe(take(1)).subscribe(async items => {
      const orderPayload = {
        items: items.map(i => ({ product_id: i.product.id, quantity: i.quantity })),
        shipping_address: this.form.value.shipping_address!,
      };

      this.orders.createOrder(orderPayload).subscribe({
        next: async order => {
          this.payment.createPaymentIntent(order.id).subscribe({
            next: async ({ client_secret }) => {
              const result = await this.stripe.confirmCardPayment(client_secret, {
                payment_method: { card: this.cardElement },
              });

              if (result.error) {
                this.error   = result.error.message;
                this.loading = false;
              } else {
                this.payment.confirmPayment(result.paymentIntent.id).subscribe(() => {
                  this.store.dispatch(clearCart());
                  this.router.navigate(['/orders']);
                });
              }
            },
          });
        },
        error: err => {
          this.error   = err.error?.message || 'Erreur lors de la commande.';
          this.loading = false;
        },
      });
    });
  }
}