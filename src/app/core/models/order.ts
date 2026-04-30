import { Product } from "./product";

export interface OrderItem {
  id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
  product?: Product;
}

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: number;
  user_id: number;
  status: OrderStatus;
  total_amount: number;
  shipping_address: string;
  items: OrderItem[];
  payment?: Payment; 
  created_at: string;
  user?: {
    id: number;
    name: string;
    email: string;
  };
}

export interface Payment {
  id: number;
  status: 'pending' | 'succeeded' | 'failed';
  amount: number;
  currency: string;
}