import { createSlice } from '@reduxjs/toolkit';

const defaultState = {
  cartItems: [],
  numItemsInCart: 0,
  cartTotal: 0,
  shipping: 500,
  tax: 0,
  orderTotal: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: defaultState,
  reducers: {
    addItem: (state, action) => {
      console.log(action.payload);
    },
    editItem: (state, action) => {},
    removeItem: (state, action) => {},
    clearCart: (state) => {},
  },
});

// Actions
export const { addItem, editItem, removeItem, clearCart } = cartSlice.actions;

// Reducer
export default cartSlice.reducer;
