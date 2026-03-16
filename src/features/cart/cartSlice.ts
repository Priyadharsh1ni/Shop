import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductId } from '../../data/products';

export type CartState = Record<ProductId, number>;

const initialState: CartState = {
  bread: 0,
  milk: 0,
  cheese: 0,
  soup: 0,
  butter: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<ProductId>) {
      state[action.payload]++;
    },
    removeItem(state, action: PayloadAction<ProductId>) {
      if (state[action.payload] > 0) {
        state[action.payload]--;
      }
    },
  },
});

export const { addItem, removeItem } = cartSlice.actions;
export default cartSlice.reducer;