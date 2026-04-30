import { Category } from "./category";

export interface ProductImage {
  id: number;
  url: string;
  is_main: boolean;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  is_active: boolean;
  category_id: number;
  category?: Category;
  images?: ProductImage[];
  main_image?: ProductImage;
}

export interface PaginatedProducts {
  data: Product[];
  current_page: number;
  last_page: number;
  total: number;
  per_page: number;
}