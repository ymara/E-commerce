import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product';
import { Category } from '../../core/models/category';
import { CategoryService } from '../../core/services/category.service';


@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './admin-products.html',
  styleUrl:    './admin-products.scss',
})
export class AdminProductsComponent implements OnInit {
  private productService  = inject(ProductService);
  private categoryService = inject(CategoryService);
  private fb              = inject(FormBuilder);

  products   : Product[]  = [];
  categories : Category[] = [];
  loading    = true;
  showModal  = false;
  editingId  : number | null = null;
  saving     = false;
  error      = '';

  form = this.fb.group({
    category_id : [null,  Validators.required],
    name        : ['',    Validators.required],
    description : [''],
    price       : [0,     [Validators.required, Validators.min(0)]],
    stock       : [0,     [Validators.required, Validators.min(0)]],
    is_active   : [true],
  });

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.productService.getProducts({ sort: 'created_at', direction: 'desc' }).subscribe(res => {
      this.products = res.data;
      this.loading  = false;
    });
    this.categoryService.getCategories().subscribe(cats => this.categories = cats);
  }

  openCreate() {
    this.editingId = null;
    this.form.reset({ is_active: true, price: 0, stock: 0 });
    this.error     = '';
    this.showModal = true;
  }

  openEdit(p: Product) {
    this.editingId = p.id;
    this.form.patchValue(p as any);
    this.error     = '';
    this.showModal = true;
  }

  save() {
    if (this.form.invalid) return;
    this.saving = true;
    const data  = this.form.value as any;
    const req$  = this.editingId
      ? this.productService.updateProduct(this.editingId, data)
      : this.productService.createProduct(data);

    req$.subscribe({
      next: () => { this.showModal = false; this.saving = false; this.load(); },
      error: err => { this.error = err.error?.message || 'Erreur.'; this.saving = false; },
    });
  }

  delete(id: number) {
    if (!confirm('Supprimer ce produit ?')) return;
    this.productService.deleteProduct(id).subscribe(() => this.load());
  }
}