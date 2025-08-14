import React, { useState } from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import { SystemInfo, UserManagement } from '../components';

/**
 * Home page component
 * Entry point for the application
 */
const HomePage = () => {
  const [tabValue, setTabValue] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <div className="home-page">
      <h1>Dashboard</h1>
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="System Information" />
          <Tab label="User Management" />
        </Tabs>
      </Box>
      
      <Box>
        {tabValue === 0 && <SystemInfo />}
        {tabValue === 1 && <UserManagement />}
      </Box>
    </div>
  );
};

export default HomePage;
