import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useSelector } from 'react-redux';

const PatientDashboard = () => {
  const patient = useSelector((state) => state.auth.currentUser);
  const visits = useSelector((state) => state.visits.filter((visit) => visit.patientId === patient.id));
  const labReports = useSelector((state) => state.labs.filter((report) => report.patientId === patient.id));

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Patient Dashboard
      </Typography>
      <Typography variant="h6" gutterBottom>
        My Visits:
      </Typography>
      {visits.map((visit) => (
        <Typography key={visit.id} variant="body1">
          Visit on {visit.date} - Diagnosis: {visit.diagnosis}
        </Typography>
      ))}
      <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
        Lab Reports:
      </Typography>
      {labReports.map((report) => (
        <Typography key={report.id} variant="body1">
          {report.testName} - Result: {report.result}
        </Typography>
      ))}
      <Button variant="contained" color="primary" sx={{ mt: 2 }}>
        View My Profile
      </Button>
    </Box>
  );
};

export default PatientDashboard;