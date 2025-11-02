import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 'h1', name: 'Central City Hospital', branches: ['b1', 'b2'] }
];

const hospitalsSlice = createSlice({
  name: 'hospitals',
  initialState,
  reducers: {
    addHospital(state, action) {
      state.push(action.payload);
    },
    updateHospital(state, action) {
      const index = state.findIndex(h => h.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deleteHospital(state, action) {
      return state.filter(h => h.id !== action.payload);
    }
  }
});

export const { addHospital, updateHospital, deleteHospital } = hospitalsSlice.actions;
export default hospitalsSlice.reducer;