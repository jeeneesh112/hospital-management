import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { store } from '../app/store';
import { addPatient } from '../features/patients/patientsSlice';

// Mock component for testing
const MockPatientList = () => {
  const patients = store.getState().patients;
  return (
    <div>
      {patients.map((patient) => (
        <div key={patient.id}>{patient.name}</div>
      ))}
    </div>
  );
};

describe('Redux Slice: Patients', () => {
  test('adds a patient to the store', () => {
    store.dispatch(
      addPatient({ id: 'p2', name: 'Jane Doe', dob: '1990-01-01', vitals: [], visits: [], reports: [] })
    );

    render(
      <Provider store={store}>
        <MockPatientList />
      </Provider>
    );

    const patientElement = screen.getByText(/Jane Doe/i);
    expect(patientElement).toBeInTheDocument();
  });
});