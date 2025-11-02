import React from 'react';
import { Box, Typography, Button } from '@mui/material';

const StaffDashboard = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Staff Dashboard
      </Typography>
      <Button variant="contained" color="primary">
        Register Patient
      </Button>
    </Box>
  );
};

export default StaffDashboard;