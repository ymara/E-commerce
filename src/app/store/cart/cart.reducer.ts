import { createReducer, on } from '@ngrx/store';
import { CartState } from '../../core/models/cart';
import { addToCart, removeFromCart, updateQuantity, clearCart } from './cart.actions';


const initialState: CartState = { items: [] };

export const cartReducer = createReducer(
  initialState,

  on(addToCart, (state, { product, quantity }) => {
    const existing = state.items.find(i => i.product.id === product.id);
    if (existing) {
      return {
        items: state.items.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        ),
      };
    }
    return { items: [...state.items, { product, quantity }] };
  }),

  on(removeFromCart, (state, { productId }) => ({
    items: state.items.filter(i => i.product.id !== productId),
  })),

  on(updateQuantity, (state, { productId, quantity }) => ({
    items: state.items.map(i =>
      i.product.id === productId ? { ...i, quantity } : i
    ),
  })),

  on(clearCart, () => initialState)
);