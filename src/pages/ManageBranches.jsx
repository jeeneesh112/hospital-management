import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import DataTable from '../components/DataTable';

const ManageBranches = () => {
  const branches = [
    { id: 'b1', name: 'Central Branch', location: 'Downtown', staffCount: 50 },
    { id: 'b2', name: 'North Branch', location: 'Uptown', staffCount: 30 },
    { id: 'b3', name: 'East Branch', location: 'Eastside', staffCount: 40 },
  ];

  const columns = [
    { field: 'id', headerName: 'Branch ID', width: 150 },
    { field: 'name', headerName: 'Branch Name', width: 200 },
    { field: 'location', headerName: 'Location', width: 200 },
    { field: 'staffCount', headerName: 'Staff Count', width: 150 },
  ];

  return (
    <Box
      sx={{
        p: 3,
        backgroundColor: '#f9f9f9',
      }}
    >
      <Typography variant="h4" gutterBottom sx={{ color: '#333' }}>
        Manage Branches
      </Typography>
      <DataTable rows={branches} columns={columns} />
      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 2 }}
      >
        Add New Branch
      </Button>
    </Box>
  );
};

export default ManageBranches;