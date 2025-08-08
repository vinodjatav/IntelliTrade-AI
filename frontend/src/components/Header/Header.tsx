// components/Header/Header.tsx
import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Badge,
  Avatar,
  Tooltip,
  CircularProgress,
} from '@mui/material';
import {
  Refresh,
  Settings,
  Notifications,
  Dashboard as DashboardIcon,
} from '@mui/icons-material';
import { HeaderProps } from '../../types';

const Header: React.FC<HeaderProps> = ({
  onRefresh,
  refreshing,
  notificationCount,
}) => {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#1a237e' }}>
      <Toolbar>
        <Avatar sx={{ mr: 2, bgcolor: 'secondary.main' }}>
          <DashboardIcon />
        </Avatar>

        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="div">
            IntelliTrade AI
          </Typography>
          <Typography variant="body2" component="div" sx={{ opacity: 0.7 }}>
            Powered by Hathor Network
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title="Notifications">
            <IconButton color="inherit">
              <Badge badgeContent={notificationCount} color="error">
                <Notifications />
              </Badge>
            </IconButton>
          </Tooltip>

          <Tooltip title="Refresh Data">
            <IconButton 
              color="inherit" 
              onClick={onRefresh}
              disabled={refreshing}
            >
              {refreshing ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                <Refresh />
              )}
            </IconButton>
          </Tooltip>

          <Tooltip title="Settings">
            <IconButton color="inherit">
              <Settings />
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;