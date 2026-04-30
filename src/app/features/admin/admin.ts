import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="admin-layout">
      <aside class="sidebar">
        <div class="sidebar-logo">Admin Panel</div>
        <nav>
          <a routerLink="/admin/products"   routerLinkActive="active">Produits</a>
          <a routerLink="/admin/categories" routerLinkActive="active">Catégories</a>
          <a routerLink="/admin/orders"     routerLinkActive="active">Commandes</a>
          <a routerLink="/admin/stats"      routerLinkActive="active">Statistiques</a>
        </nav>
        <a routerLink="/" class="back-link">Retour au site</a>
      </aside>
      <main class="admin-content">
        <router-outlet />
      </main>
    </div>
  `,
  styleUrl: './admin.scss',
})
export class AdminComponent {}