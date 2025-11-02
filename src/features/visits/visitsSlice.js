import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  {
    id: 'v1',
    patientId: 'p1',
    doctorId: 'u2',
    date: '2025-10-01',
    vitals: { bp: '120/80', weight: 75 },
    diagnosis: 'Flu',
    prescriptions: ['Medicine A'],
    tests: ['Blood Test']
  }
];

const visitsSlice = createSlice({
  name: 'visits',
  initialState,
  reducers: {
    addVisit(state, action) {
      state.push(action.payload);
    },
    updateVisit(state, action) {
      const index = state.findIndex(v => v.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deleteVisit(state, action) {
      return state.filter(v => v.id !== action.payload);
    }
  }
});

export const { addVisit, updateVisit, deleteVisit } = visitsSlice.actions;
export default visitsSlice.reducer;