import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  {
    id: 'p1',
    name: 'John Doe',
    dob: '1980-05-10',
    vitals: [{ date: '2025-10-01', bp: '120/80', weight: 75 }],
    visits: [],
    reports: []
  }
];

const patientsSlice = createSlice({
  name: 'patients',
  initialState,
  reducers: {
    addPatient(state, action) {
      state.push(action.payload);
    },
    updatePatient(state, action) {
      const index = state.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deletePatient(state, action) {
      return state.filter(p => p.id !== action.payload);
    }
  }
});

export const { addPatient, updatePatient, deletePatient } = patientsSlice.actions;
export default patientsSlice.reducer;