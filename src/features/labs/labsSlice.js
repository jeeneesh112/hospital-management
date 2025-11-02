import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  {
    id: 'lab1',
    patientId: 'p1',
    visitId: 'v1',
    testName: 'Blood Test',
    result: 'Normal',
    reportFile: null
  }
];

const labsSlice = createSlice({
  name: 'labs',
  initialState,
  reducers: {
    addLab(state, action) {
      state.push(action.payload);
    },
    updateLab(state, action) {
      const index = state.findIndex(l => l.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
    deleteLab(state, action) {
      return state.filter(l => l.id !== action.payload);
    }
  }
});

export const { addLab, updateLab, deleteLab } = labsSlice.actions;
export default labsSlice.reducer;