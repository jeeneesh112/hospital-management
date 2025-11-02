import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { useSelector } from 'react-redux';

const SubAdminDashboard = () => {
  const branches = useSelector((state) => state.hospitals[0].branches); // Assuming one hospital for simplicity
  const staff = useSelector((state) => state.users.filter((user) => user.role === 'staff'));

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        SubAdmin Dashboard
      </Typography>
      <Typography variant="h6" gutterBottom>
        Branches:
      </Typography>
      {branches.map((branch, index) => (
        <Typography key={index} variant="body1">
          Branch ID: {branch}
        </Typography>
      ))}
      <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
        Staff Members:
      </Typography>
      {staff.map((member) => (
        <Typography key={member.id} variant="body1">
          {member.name} - Role: {member.role}
        </Typography>
      ))}
      <Button variant="contained" color="primary" sx={{ mt: 2 }}>
        View Billing Overview
      </Button>
    </Box>
  );
};

export default SubAdminDashboard;