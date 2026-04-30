import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';


@Component({
  selector: 'app-admin-stats',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stats-page">
      <h2>Tableau de bord</h2>

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">Chiffre d'affaires</span>
          <span class="kpi-value">{{ stats?.revenue | currency:'EUR' }}</span>
          <span class="kpi-sub">Total des commandes payées</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Commandes</span>
          <span class="kpi-value">{{ stats?.orders_count }}</span>
          <span class="kpi-sub">Toutes commandes</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Clients</span>
          <span class="kpi-value">{{ stats?.users_count }}</span>
          <span class="kpi-sub">Inscrits au total</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">Produits actifs</span>
          <span class="kpi-value">{{ stats?.products_count }}</span>
          <span class="kpi-sub">En ligne</span>
        </div>
      </div>

      <div class="recent-section">
        <h3>Dernières commandes</h3>
        <div class="recent-orders">
          <div class="order-row" *ngFor="let o of stats?.recent_orders">
            <span class="id">#{{ o.id }}</span>
            <span class="amount">{{ o.total_amount | currency:'EUR' }}</span>
            <span class="date">{{ o.created_at | date:'dd/MM HH:mm' }}</span>
            <span class="badge-status" [attr.data-status]="o.status">{{ o.status }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './admin-stats.scss',
})
export class AdminStatsComponent implements OnInit {
  private http  = inject(HttpClient);
  stats: any    = null;

  ngOnInit() {
    this.http.get(`${environment.apiUrl}/admin/stats`).subscribe(data => this.stats = data);
  }
}