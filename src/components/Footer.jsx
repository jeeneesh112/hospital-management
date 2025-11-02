import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box
      sx={{
        textAlign: 'center',
        py: 2,
        backgroundColor: '#f5f5f5',
        borderTop: '1px solid #ddd',
      }}
    >
      <Typography variant="body2">
        © 2025 Hospital Management System. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;