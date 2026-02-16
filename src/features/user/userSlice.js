import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: { username: 'codding addict' },
  theme: 'dracula',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginUser: (state, action) => {
      console.log('login');
    },
    logoutUser: (state) => {
      console.log('logout');
    },
    toggleTheme: (state) => {
      console.log('toggle theme');
    },
  },
});

// Actions
export const { loginUser, logoutUser, toggleTheme } = userSlice.actions;

// Reducer
export default userSlice.reducer;
