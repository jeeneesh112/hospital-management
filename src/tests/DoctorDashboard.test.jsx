import { render, screen, fireEvent } from '@testing-library/react';
import DoctorDashboard from '../pages/DoctorDashboard';
import '@testing-library/jest-dom';

describe('DoctorDashboard', () => {
  test('renders the dashboard title', () => {
    render(<DoctorDashboard />);
    const titleElement = screen.getByText(/Doctor Dashboard/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders the View Patients button', () => {
    render(<DoctorDashboard />);
    const buttonElement = screen.getByRole('button', { name: /View Patients/i });
    expect(buttonElement).toBeInTheDocument();
  });

  test('button click does not throw errors', () => {
    render(<DoctorDashboard />);
    const buttonElement = screen.getByRole('button', { name: /View Patients/i });
    fireEvent.click(buttonElement);
    // No specific action is defined for the button, so just ensure no errors occur
    expect(buttonElement).toBeEnabled();
  });
});