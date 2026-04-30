import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Store } from '@ngrx/store';
import { ProductService, ProductFilters } from '../../core/services/product.service';

import { addToCart } from '../../store/cart/cart.actions';
import { PaginatedProducts, Product } from '../../core/models/product';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="catalogue">
      <div class="filters">
        <input [(ngModel)]="search" (input)="onSearch()" placeholder="Rechercher un produit..." />
        <select [(ngModel)]="sortField" (change)="loadProducts()">
          <option value="created_at">Nouveautés</option>
          <option value="price">Prix croissant</option>
        </select>
      </div>

      <div class="products-grid" *ngIf="!loading; else skeleton">
        <div class="product-card" *ngFor="let product of products">
          <a [routerLink]="['/products', product.slug]">
            <img [src]="product.main_image?.url || 'assets/placeholder.png'" [alt]="product.name" />
            <h3>{{ product.name }}</h3>
            <p class="price">{{ product.price | currency:'EUR' }}</p>
          </a>
          <button (click)="addToCart(product)" [disabled]="product.stock === 0">
            {{ product.stock === 0 ? 'Rupture de stock' : 'Ajouter au panier' }}
          </button>
        </div>
      </div>

      <ng-template #skeleton>
        <div class="products-grid">
          <div class="product-card skeleton" *ngFor="let i of [1,2,3,4,5,6]"></div>
        </div>
      </ng-template>

      <div class="pagination">
        <button (click)="prevPage()" [disabled]="currentPage === 1">Précédent</button>
        <span>Page {{ currentPage }} / {{ lastPage }}</span>
        <button (click)="nextPage()" [disabled]="currentPage === lastPage">Suivant</button>
      </div>
    </div>
  `,
})
export class CatalogueComponent implements OnInit {
  private productService = inject(ProductService);
  private store          = inject(Store);

  products    : Product[] = [];
  loading     = true;
  currentPage = 1;
  lastPage    = 1;
  search      = '';
  sortField   = 'created_at';
  searchTimer : any;

  ngOnInit() { this.loadProducts(); }

  loadProducts() {
    this.loading = true;
    const filters: ProductFilters = {
      page: this.currentPage,
      sort: this.sortField,
      direction: this.sortField === 'price' ? 'asc' : 'desc',
      search: this.search || undefined,
    };

    this.productService.getProducts(filters).subscribe({
      next: (res: PaginatedProducts) => {
        this.products    = res.data;
        this.currentPage = res.current_page;
        this.lastPage    = res.last_page;
        this.loading     = false;
      },
    });
  }

  onSearch() {
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      this.currentPage = 1;
      this.loadProducts();
    }, 400);
  }

  addToCart(product: Product) {
    this.store.dispatch(addToCart({ product, quantity: 1 }));
  }

  prevPage() { if (this.currentPage > 1) { this.currentPage--; this.loadProducts(); } }
  nextPage() { if (this.currentPage < this.lastPage) { this.currentPage++; this.loadProducts(); } }
}