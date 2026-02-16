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
    editItem: (state, action) => {
      const { cartID, amount } = action.payload;

      const item = state.cartItems.find((i) => i.cartID === cartID);
      state.numItemsInCart += amount - item.amount;
      state.cartTotal += item.price * (amount - item.amount);
      item.amount = amount;
      // Calculate total
      cartSlice.caseReducers.calculateTotal(state);
      // Toastify
      toast.success('Cart updated');
    },
    removeItem: (state, action) => {
      console.log(action.payload);
      const { cartID } = action.payload;

      const product = state.cartItems.find((i) => i.cartID);
      state.cartItems = state.cartItems.filter((i) => i.cartID !== cartID);
      state.numItemsInCart -= product.amount;
      state.cartTotal -= product.price * product.amount;
      // Calculate total
      cartSlice.caseReducers.calculateTotal(state);
      // Toastify
      toast.error('Item removed from cart');
    },
    clearCart: (state) => {
      localStorage.setItem('cart', JSON.stringify(defaultState));
      return defaultState;
    },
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
