import React from 'react';
import {
  AppBar, Toolbar, IconButton, InputBase, Box, Divider, Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useColorMode } from '../theme'; // <-- custom hook from theme.js
import { useLocation } from 'react-router-dom';

// Icons
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import SearchIcon from '@mui/icons-material/Search';
import AppsOutlinedIcon from '@mui/icons-material/AppsOutlined';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import RefreshOutlinedIcon from '@mui/icons-material/RefreshOutlined';
import NotificationsActiveOutlinedIcon from '@mui/icons-material/NotificationsActiveOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';

const Header = ({ toggleRightbar }) => {
  const theme = useTheme();
  const { toggleColorMode } = useColorMode();
 const location = useLocation(); // React hook to track route changes
  const isOrders = location.pathname.endsWith('orders');
  
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: theme.palette.background.default,
        borderBottom: '1px solid',
        borderColor: theme.palette.divider,
        width: '100%',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: '64px !important' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton edge="start" color="inherit" aria-label="menu" sx={{ mr: 1, '&:hover': { bgcolor: 'action.hover' } }}>
            <GridViewOutlinedIcon sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }} />
          </IconButton>
          <IconButton color="inherit" sx={{ mr: 1.5, '&:hover': { bgcolor: 'action.hover' } }}>
            <StarBorderOutlinedIcon sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }} />
          </IconButton>

          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Dashboards
          </Typography>
          <Divider orientation="vertical" flexItem sx={{ height: 16, alignSelf: 'center', mx: 1.5 }} />
          <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
          {isOrders ? 'Orderlist' : 'Default'}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 2,
              p: '2px 4px',
              width: 250,
            }}
          >
            <IconButton sx={{ p: '8px' }} aria-label="search" disabled>
              <SearchIcon sx={{ color: 'text.secondary', fontSize: 20 }} />
            </IconButton>
            <InputBase
              placeholder="Search..."
              sx={{ ml: 1, flex: 1, fontSize: '0.875rem' }}
            />
            <Box
              component="kbd"
              sx={{
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '4px',
                px: '6px',
                py: '2px',
                fontSize: '0.7rem',
                fontWeight: 'bold',
                color: 'text.secondary',
                lineHeight: '1',
                ml: 1,
                mr: 1,
              }}
            >
              /
            </Box>
          </Box>
          <IconButton
            color="inherit"
            onClick={toggleColorMode}
            sx={{ '&:hover': { bgcolor: 'action.hover' } }}
          >
            {theme.palette.mode === 'dark' ? (
              <LightModeOutlinedIcon sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }} />
            ) : (
              <DarkModeOutlinedIcon sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }} />
            )}
          </IconButton>

          <IconButton color="inherit" sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
            <RefreshOutlinedIcon sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }} />
          </IconButton>
          <IconButton onClick={toggleRightbar} color="inherit" sx={{ '&:hover': { bgcolor: 'action.hover' }, cursor: 'pointer' }}>
            <NotificationsActiveOutlinedIcon sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }} />
          </IconButton>
          <IconButton color="inherit" sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
            <AppsOutlinedIcon sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }} />
          </IconButton>

        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
