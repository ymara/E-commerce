import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Order } from '../models/order';


@Injectable({ providedIn: 'root' })
export class OrderService {
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/orders`;

  getOrders() {
    return this.http.get<{ data: Order[] }>(this.api);
  }

  getOrder(id: number) {
    return this.http.get<Order>(`${this.api}/${id}`);
  }

  createOrder(payload: { items: { product_id: number; quantity: number }[]; shipping_address: string }) {
    return this.http.post<Order>(this.api, payload);
  }
}