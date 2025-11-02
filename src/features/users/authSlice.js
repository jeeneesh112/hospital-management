import { createSlice } from '@reduxjs/toolkit';
import usersDemo from './usersDemo';

const initialState = {
  currentUser: null,
  token: null,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action) {
      const { email, password } = action.payload;
      const user = usersDemo.find(
        (u) => u.email === email && u.password === password
      );
      if (user) {
        state.currentUser = user;
        state.token = 'mock-token';
        state.error = null;
      } else {
        state.error = 'Invalid credentials';
      }
    },
    logout(state) {
      state.currentUser = null;
      state.token = null;
      state.error = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;