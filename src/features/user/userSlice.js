import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const themes = {
  winter: 'winter',
  dracula: 'dracula',
};

const getThemeFromLocalStorage = () => {
  const theme = localStorage.getItem('theme') || themes.winter;
  // Add the data-theme attribute to the html tag
  document.documentElement.setAttribute('data-theme', theme);

  return theme;
};

const initialState = {
  user: { username: 'Adriano Ayala' },
  theme: getThemeFromLocalStorage(),
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginUser: (state, action) => {
      console.log('login action');
      console.log(action.payload);
    },
    logoutUser: (state) => {
      state.user = null;
      // Remove user to the local storage
      localStorage.removeItem('user');
      // Toastify
      toast.success('Logged out successfully');
    },
    toggleTheme: (state) => {
      const { winter, dracula } = themes;
      state.theme = state.theme === dracula ? winter : dracula;
      // Add the data-theme attribute to the html tag
      document.documentElement.setAttribute('data-theme', state.theme);
      // Add the theme value to the local storage
      localStorage.setItem('theme', state.theme);
    },
  },
});

// Actions
export const { loginUser, logoutUser, toggleTheme } = userSlice.actions;

// Reducer
export default userSlice.reducer;
