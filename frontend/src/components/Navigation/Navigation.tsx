// components/Navigation/Navigation.tsx
import React from 'react';
import { Box, Tabs, Tab } from '@mui/material';
import {
  Dashboard as DashboardIcon,
  TrendingUp,
  Security,
  Psychology,
} from '@mui/icons-material';
import { NavigationProps } from '../../types';

const Navigation: React.FC<NavigationProps> = ({ currentTab, onTabChange }) => {
  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Tabs
        value={currentTab}
        onChange={onTabChange}
        centered
        sx={{ backgroundColor: 'background.paper' }}
      >
        <Tab
          icon={<DashboardIcon />}
          label="Dashboard"
          iconPosition="start"
        />
        <Tab
          icon={<TrendingUp />}
          label="Trading"
          iconPosition="start"
        />
        <Tab
          icon={<Security />}
          label="Security"
          iconPosition="start"
        />
        <Tab
          icon={<Psychology />}
          label="AI Insights"
          iconPosition="start"
        />
      </Tabs>
    </Box>
  );
};

export default Navigation;