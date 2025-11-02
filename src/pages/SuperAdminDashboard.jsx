import React from 'react';
import { Box, Typography, Button, Card, CardContent, Grid } from '@mui/material';
import { useSelector } from 'react-redux';

const SuperAdminDashboard = () => {
  const hospitals = useSelector((state) => state.hospitals);

  const analyticsData = [
    { title: 'Total Hospitals', value: hospitals.length },
    { title: 'Active Branches', value: 10 },
    { title: 'Registered Users', value: 100 },
    { title: 'Monthly Revenue', value: '$50,000' },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        SuperAdmin Dashboard
      </Typography>
      <Grid container spacing={2} sx={{ mb: 3 }}>
        {analyticsData.map((data, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {data.title}
                </Typography>
                <Typography variant="h4" color="primary">
                  {data.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Typography variant="h6" gutterBottom>
        Managed Hospitals:
      </Typography>
      {hospitals.map((hospital) => (
        <Typography key={hospital.id} variant="body1">
          {hospital.name}
        </Typography>
      ))}
      <Button variant="contained" color="primary" sx={{ mt: 2 }}>
        Manage Hospitals
      </Button>
    </Box>
  );
};

export default SuperAdminDashboard;