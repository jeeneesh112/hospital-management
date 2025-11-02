import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemText,
  Typography,
  Button,
  ListItemIcon,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../features/users/authSlice';
import HomeIcon from '@mui/icons-material/Home';
import BusinessIcon from '@mui/icons-material/Business';
import EventIcon from '@mui/icons-material/Event';
import ReportIcon from '@mui/icons-material/Report';

const Sidebar = ({ role }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const menuItems = {
    superadmin: [
      { text: 'Manage Hospitals', path: '/superadmin', icon: <HomeIcon /> },
      { text: 'Manage Branches', path: '/superadmin/branches', icon: <BusinessIcon /> },
      { text: 'Appointments', path: '/superadmin/appointments', icon: <EventIcon /> },
      { text: 'Reports', path: '/superadmin/reports', icon: <ReportIcon /> },
    ],
    subadmin: [
      { text: 'Manage Branches', path: '/subadmin' },
      { text: 'Staff Management', path: '/subadmin/staff' },
      { text: 'Appointments', path: '/subadmin/appointments' },
      { text: 'Reports', path: '/subadmin/reports' },
    ],
    doctor: [
      { text: 'My Patients', path: '/doctor' },
      { text: 'Prescriptions', path: '/doctor/prescriptions' },
      { text: 'Appointments', path: '/doctor/appointments' },
      { text: 'Reports', path: '/doctor/reports' },
    ],
    staff: [
      { text: 'Register Patients', path: '/staff' },
      { text: 'Billing', path: '/staff/billing' },
      { text: 'Appointments', path: '/staff/appointments' },
      { text: 'Reports', path: '/staff/reports' },
    ],
    patient: [
      { text: 'My Profile', path: '/patient' },
      { text: 'Lab Reports', path: '/patient/reports' },
      { text: 'Appointments', path: '/patient/appointments' },
    ],
  };

  const handleSignOut = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <Box
      sx={{
        width: 250,
        backgroundColor: '#f0f0f0',
        color: '#333',
        height: '100vh',
        borderRight: '1px solid #ddd',
        p: 2,
      }}
    >
      <Typography variant="h6" sx={{ mb: 2, textAlign: 'center', color: '#333' }}>
        {role.charAt(0).toUpperCase() + role.slice(1)} Panel
      </Typography>
      <List>
        {menuItems[role]?.map((item, index) => (
          <ListItem
            button
            key={index}
            onClick={() => navigate(item.path)}
            sx={{
              '&:hover': {
                backgroundColor: '#e0e0e0',
              },
              color: '#333',
            }}
          >
            <ListItemIcon sx={{ color: '#333' }}>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItem>
        ))}
      </List>
      <Button
        variant="contained"
        color="error"
        onClick={handleSignOut}
        sx={{ mt: 2, width: '100%' }}
      >
        Sign Out
      </Button>
    </Box>
  );
};

export default Sidebar;