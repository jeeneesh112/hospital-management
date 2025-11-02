import React from 'react';
import { Box } from '@mui/material';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ role, children }) => {
  return (
    <Box sx={{ display: 'flex', height: '100vh', flexDirection: 'column' }}>
      <Header role={role} />
      <Box sx={{ display: 'flex', flexGrow: 1 }}>
        <Sidebar role={role} />
        <Box sx={{ flexGrow: 1, p: 3 }}>{children}</Box>
      </Box>
      <Footer />
    </Box>
  );
};

export default Layout;