import { createAction, props } from '@ngrx/store';
import { Product } from '../../core/models/product';


export const addToCart     = createAction('[Cart] Add Item',    props<{ product: Product; quantity: number }>());
export const removeFromCart = createAction('[Cart] Remove Item', props<{ productId: number }>());
export const updateQuantity = createAction('[Cart] Update Qty',  props<{ productId: number; quantity: number }>());
export const clearCart      = createAction('[Cart] Clear');