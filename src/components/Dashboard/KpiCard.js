import React from 'react';
import { Card, Box, Typography } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

const KpiCard = ({ 
  title, 
  value, 
  change,
  bgColor = '#f9f9f9',
  flag
}) => {
  const isPositive = change.startsWith('+');
  return (
    <Card
      sx={{
        p: { xs: 1.5, sm: 2, md: 3 },       
        borderRadius: { xs: '12px', sm: '16px' },
        boxShadow: 'none',
        backgroundColor: bgColor,
        width: { xs: '140px', sm: '180px', md: '202px' }, 
        height: { xs: '90px', sm: '100px', md: '112px' }, 
      }}
    >
      <Typography 
        sx={{ 
          fontWeight: 600, 
          fontSize: { xs: '12px', sm: '13px', md: '14px' }, 
          ...(flag === 1 && { color: 'rgba(28, 28, 28, 1)' })
        }}
      >
        {title}
      </Typography>
      <Box sx={{ mt: { xs: 1, sm: 1.5, md: 2 }, display: 'flex', alignItems: 'center' }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 600, 
            flexGrow: 1, 
            fontSize: { xs: '18px', sm: '22px', md: '24px' }, 
           ...(flag === 1 && { color: 'rgba(28, 28, 28, 1)' })
          }}
        >
          {value}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Typography
            variant="body2"
            sx={{
              fontWeight: 400,
              fontSize: { xs: '10px', sm: '11px', md: '12px' },
              color: isPositive ? 'success.main' : 'error.main',
              display: 'flex',
              alignItems: 'center',
              gap: { xs: 0.3, sm: 0.5, md: 1 },
            }}
          >
            {change} 
            {isPositive ? (
              <ArrowUpwardIcon fontSize="small" />
            ) : (
              <ArrowDownwardIcon fontSize="small" />
            )}
          </Typography>
        </Box>
      </Box>
    </Card>
  );
};

export default KpiCard;
