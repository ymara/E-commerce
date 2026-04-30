import { createSelector, createFeatureSelector } from '@ngrx/store';
import { CartState } from '../../core/models/cart';


const selectCartState = createFeatureSelector<CartState>('cart');

export const selectCartItems = createSelector(selectCartState, s => s.items);
export const selectCartCount = createSelector(selectCartItems, items =>
  items.reduce((acc, i) => acc + i.quantity, 0)
);
export const selectCartTotal = createSelector(selectCartItems, items =>
  items.reduce((acc, i) => acc + i.product.price * i.quantity, 0)
);