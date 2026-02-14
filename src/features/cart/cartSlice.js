import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const defaultState = {
  cartItems: [],
  numItemsInCart: 0,
  cartTotal: 0,
  shipping: 500,
  tax: 0,
  orderTotal: 0,
};

// Get local storage
const getCartFromLocalStorage = () => {
  return JSON.parse(localStorage.getItem('cart')) || defaultState;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: getCartFromLocalStorage,
  reducers: {
    addItem: (state, action) => {
      const { product } = action.payload;
      const item = state.cartItems.find((i) => i.cartID === product.cartID);

      if (item) {
        item.amount += product.amount;
      } else {
        state.cartItems.push(product);
      }
      state.numItemsInCart += product.amount;
      state.cartTotal += product.price * product.amount;
      // Calculate total
      cartSlice.caseReducers.calculateTotal(state);
      // Toastify
      toast.success('Item added to cart');
    },
    editItem: (state, action) => {},
    removeItem: (state, action) => {},
    clearCart: (state) => {},
    calculateTotal: (state) => {
      state.tax = 0.1 * state.cartTotal;
      state.orderTotal = state.cartTotal + state.shipping + state.tax;

      // Local storage
      localStorage.setItem('cart', JSON.stringify(state));
    },
  },
});

// Actions
export const { addItem, editItem, removeItem, clearCart } = cartSlice.actions;

// Reducer
export default cartSlice.reducer;
