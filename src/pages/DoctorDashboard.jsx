import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useSelector } from 'react-redux';

const DoctorDashboard = () => {
  const doctor = useSelector((state) => state.auth.currentUser);
  const patients = useSelector((state) => state.patients.filter((patient) => patient.doctorId === doctor.id));
  const visits = useSelector((state) => state.visits.filter((visit) => visit.doctorId === doctor.id));

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Doctor Dashboard
      </Typography>
      <Typography variant="h6" gutterBottom>
        My Patients:
      </Typography>
      {patients.map((patient) => (
        <Typography key={patient.id} variant="body1">
          {patient.name} - DOB: {patient.dob}
        </Typography>
      ))}
      <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
        Visit History:
      </Typography>
      {visits.map((visit) => (
        <Typography key={visit.id} variant="body1">
          Visit on {visit.date} - Diagnosis: {visit.diagnosis}
        </Typography>
      ))}
      <Button variant="contained" color="primary" sx={{ mt: 2 }}>
        Add Prescription
      </Button>
    </Box>
  );
};

export default DoctorDashboard;