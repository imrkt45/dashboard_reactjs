import React from 'react';
import {
  Box,
  Card,
  LinearProgress,
  List,
  ListItem,
  Typography,
  useTheme
} from '@mui/material';

const locations = [
  { name: 'New York', value: 72, progress: 72 },
  { name: 'San Francisco', value: 39, progress: 39 },
  { name: 'Sydney', value: 25, progress: 25 },
  { name: 'Singapore', value: 61, progress: 61 },
];

const dotPositions = [
  { top: '35%', left: '22%' },
  { top: '40%', left: '16%' },
  { top: '78%', left: '85%' },
  { top: '55%', left: '74%' },
];

const RevenueByLocation = () => {
  const theme = useTheme();
  return (
    <Card
      sx={{
        borderRadius: '16px',
        bgcolor: theme.palette.background.card,
        width: '100%',
        maxWidth: "260px",
        minWidth:"200px",
        mx: 'auto',
        p: { xs: 2, sm: 3 },
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: 'bold',
          mb: 2,
          fontSize: { xs: '14px', sm: '18px' },
        }}
      >
        Revenue by Location
      </Typography>
      <Box
        sx={{
          position: 'relative',
          mb: 3,
        }}
      >
        <Box
          component="img"
          src="/world-map.svg"
          alt="World Map with locations"
          sx={{
            width: '100%',
            height: 'auto',
            display: 'block',
          }}
        />
        {dotPositions.map((pos, index) => (
          <Box
            key={index}
            sx={{
              position: 'absolute',
              top: pos.top,
              left: pos.left,
              width: { xs: 7, sm: 9 },
              height: { xs: 7, sm: 9 },
              bgcolor: 'black',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </Box>
      <List disablePadding>
        {locations.map((location) => (
          <ListItem key={location.name} disableGutters sx={{ py: { xs: 1.5, sm: 2 } }}>
            <Box sx={{ width: '100%' }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  mb: 1,
                }}
              >
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 500,
                    fontSize: { xs: '14px', sm: '16px' },
                  }}
                >
                  {location.name}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 500,
                    fontSize: { xs: '14px', sm: '16px' },
                  }}
                >
                  {location.value}K
                </Typography>
              </Box>
              <LinearProgress
                variant="determinate"
                value={location.progress}
                sx={{
                  height: { xs: 6, sm: 8 },
                  borderRadius: 5,
                  bgcolor: theme.palette.grey[200],
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 5,
                    bgcolor: '#A9B8C5',
                  },
                }}
              />
            </Box>
          </ListItem>
        ))}
      </List>
    </Card>
  );
};
export default RevenueByLocation;