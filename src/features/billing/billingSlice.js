import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  {
    id: 'bill1',
    visitId: 'v1',
    items: [
      { desc: 'Consultation', amount: 20 }
    ],
    payments: [
      { method: 'cash', amount: 20 }
    ],
    total: 20
  }
];

const billingSlice = createSlice({
  name: 'billing',
  initialState,
  reducers: {
    addBill(state, action) {
      state.push(action.payload);
    },
    updateBill(state, action) {
      const index = state.findIndex(b => b.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deleteBill(state, action) {
      return state.filter(b => b.id !== action.payload);
    }
  }
});

export const { addBill, updateBill, deleteBill } = billingSlice.actions;
export default billingSlice.reducer;