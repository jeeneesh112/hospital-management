import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/users/authSlice';
import patientsReducer from '../features/patients/patientsSlice';
import hospitalsReducer from '../features/hospitals/hospitalsSlice';
import visitsReducer from '../features/visits/visitsSlice';
import labsReducer from '../features/labs/labsSlice';
import billingReducer from '../features/billing/billingSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    patients: patientsReducer,
    hospitals: hospitalsReducer,
    visits: visitsReducer,
    labs: labsReducer,
    billing: billingReducer,
  },
});