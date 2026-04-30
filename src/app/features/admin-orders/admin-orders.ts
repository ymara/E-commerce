import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Order, OrderStatus } from '../../core/models/order';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-orders.html',
  styleUrl:    './admin-orders.scss',
})
export class AdminOrdersComponent implements OnInit {
  private http = inject(HttpClient);

  orders  : Order[] = [];
  loading = true;
  selected: Order | null = null;

  readonly statuses: OrderStatus[] = ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'];

  readonly statusLabels: Record<OrderStatus, string> = {
    pending:    'En attente',
    paid:       'Payé',
    processing: 'En cours',
    shipped:    'Expédié',
    delivered:  'Livré',
    cancelled:  'Annulé',
  };

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.http.get<{ data: Order[] }>(`${environment.apiUrl}/admin/orders`).subscribe(res => {
      this.orders  = res.data;
      this.loading = false;
    });
  }

  updateStatus(order: Order, status: OrderStatus) {
    this.http.patch(`${environment.apiUrl}/admin/orders/${order.id}`, { status }).subscribe(() => {
      order.status = status;
    });
  }

  getStatusClass(status: OrderStatus): string {
    const map: Record<OrderStatus, string> = {
      pending: 'warning', paid: 'info', processing: 'info',
      shipped: 'primary', delivered: 'success', cancelled: 'danger',
    };
    return map[status];
  }
}