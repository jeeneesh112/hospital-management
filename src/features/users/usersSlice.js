import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 'u1', role: 'superadmin', name: 'Admin', email: 'admin@hms.com', password: 'admin' },
  { id: 'u2', role: 'doctor', name: 'Dr. Smith', email: 'smith@hms.com', password: 'doc' },
  { id: 'u3', role: 'staff', name: 'Bob', email: 'bob@hms.com', password: 'staff' },
  { id: 'u4', role: 'patient', name: 'John Doe', email: 'john@hms.com', password: '1234' }
];

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser(state, action) {
      state.push(action.payload);
    },
    updateUser(state, action) {
      const index = state.findIndex(u => u.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deleteUser(state, action) {
      return state.filter(u => u.id !== action.payload);
    }
  }
});

export const { addUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;