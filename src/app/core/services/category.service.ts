import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { PaginatedProducts, Product } from '../models/product';
import { Category } from '../models/category';


export interface ProductFilters {
  category?: string;
  search?: string;
  min_price?: number;
  max_price?: number;
  page?: number;
  sort?: string;
  direction?: 'asc' | 'desc';
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  getCategories() {
  return this.http.get<Category[]>(`${environment.apiUrl}/categories`);
  }
  private http = inject(HttpClient);
  private api = `${environment.apiUrl}/products`;

  getProducts(filters: ProductFilters = {}) {
    let params = new HttpParams();
    Object.entries(filters).forEach(([key, val]) => {
      if (val !== undefined && val !== null) {
        params = params.set(key, String(val));
      }
    });
    return this.http.get<PaginatedProducts>(this.api, { params });
  }

  getProduct(slug: string) {
    return this.http.get<Product>(`${this.api}/${slug}`);
  }

  createProduct(data: Partial<Product>) {
    return this.http.post<Product>(`${environment.apiUrl}/admin/products`, data);
  }

  updateProduct(id: number, data: Partial<Product>) {
    return this.http.put<Product>(`${environment.apiUrl}/admin/products/${id}`, data);
  }

  deleteProduct(id: number) {
    return this.http.delete(`${environment.apiUrl}/admin/products/${id}`);
  }
}