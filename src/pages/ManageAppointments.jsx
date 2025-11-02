import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import DataTable from '../components/DataTable';

const ManageAppointments = () => {
  const appointments = [
    { id: 'a1', patient: 'John Doe', doctor: 'Dr. Smith', date: '2025-11-01', time: '10:00 AM' },
    { id: 'a2', patient: 'Jane Doe', doctor: 'Dr. Brown', date: '2025-11-02', time: '11:00 AM' },
    { id: 'a3', patient: 'Alice', doctor: 'Dr. Green', date: '2025-11-03', time: '12:00 PM' },
  ];

  const columns = [
    { field: 'id', headerName: 'Appointment ID', width: 150 },
    { field: 'patient', headerName: 'Patient Name', width: 200 },
    { field: 'doctor', headerName: 'Doctor Name', width: 200 },
    { field: 'date', headerName: 'Date', width: 150 },
    { field: 'time', headerName: 'Time', width: 150 },
  ];

  return (
    <Box
      sx={{
        p: 3,
        backgroundColor: '#f9f9f9',
      }}
    >
      <Typography variant="h4" gutterBottom sx={{ color: '#333' }}>
        Manage Appointments
      </Typography>
      <DataTable rows={appointments} columns={columns} />
      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
      >
        Add New Appointment
      </Button>
    </Box>
  );
};

export default ManageAppointments;