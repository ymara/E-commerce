import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { loadStripe } from '@stripe/stripe-js';
import { environment } from '../../environments/environment';


@Injectable({ providedIn: 'root' })
export class PaymentService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/payments`;
  private stripePromise = loadStripe(environment.stripePublicKey);

  createPaymentIntent(orderId: number) {
    return this.http.post<{ client_secret: string }>(`${this.api}/intent`, { order_id: orderId });
  }

  confirmPayment(paymentIntentId: string) {
    return this.http.post<{ status: string }>(`${this.api}/confirm`, {
      payment_intent_id: paymentIntentId,
    });
  }

  async getStripe() {
    return await this.stripePromise;
  }
}