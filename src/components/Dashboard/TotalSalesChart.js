import * as React from 'react';
import { PieChart } from '@mui/x-charts/PieChart';
import { Box, Typography, useTheme, useMediaQuery } from '@mui/material';

export default function TotalSalesDonutChart() {
  const theme = useTheme();

  const isXs = useMediaQuery(theme.breakpoints.down('sm')); 
  const isSm = useMediaQuery(theme.breakpoints.between('sm', 'md')); 
  const isMdUp = useMediaQuery(theme.breakpoints.up('md')); 

  const data = [
    { value: 300.56, label: 'Direct', color: '#1B1E21' },
    { value: 135.18, label: 'Affiliate', color: '#B3E0B3' },
    { value: 154.02, label: 'Sponsored', color: '#97A9FF' },
    { value: 48.96, label: 'E-mail', color: '#B7D9F8' },
  ];

  const totalSales = data.reduce((sum, item) => sum + item.value, 0);
  const directSalesPercentage = ((data[0].value / totalSales) * 100).toFixed(1);

  const chartWidth = isXs ? 200 : isSm ? 250 : isMdUp ? 300 : 250;
  const chartHeight = isXs ? 200 : isSm ? 250 : isMdUp ? 300 : 250;
  const innerRadius = isXs ? 50 : isSm ? 65 : isMdUp ? 80 : 65;
  const outerRadius = isXs ? 80 : isSm ? 100 : isMdUp ? 120 : 100;
  const padding = isXs ? 12 : isSm ? 16 : isMdUp ? 24 : 16;
  const titleFontSize = isXs ? '13px' : isSm ? '15px' : isMdUp ? '18px' : '17px';
  const percentageFontSize = isXs ? '0.8rem' : isSm ? '0.9rem' : isMdUp ? '1rem' : '0.9rem';
  const legendGap = isXs ? 8 : isSm ? 12 : isMdUp ? 16 : 12;

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.card,
        borderRadius: '12px',
        padding: `${padding}px`,
        boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        // margin: '20px',
        width: '100%',
        maxWidth: isXs ? '90%' : isSm ? 350 : 380,
      }}
    >
      <Typography
        variant="h5"
        component="h2"
        sx={{
          fontWeight: 600,
          marginBottom: `${padding}px`,
          fontSize: titleFontSize,
        }}
      >
        Total Sales
      </Typography>

      <Box sx={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center', paddingRight:'20px' }}>
        <PieChart
          series={[
            {
              data: data,
              innerRadius: innerRadius,
              outerRadius: outerRadius,
              paddingAngle: 5,
              cornerRadius: 5,
              startAngle: -90,
              endAngle: 270,
              highlightScope: { faded: 'global', highlighted: 'item' },
              faded: { innerRadius, additionalRadius: -10, color: 'gray' },
            },
          ]}
          height={chartHeight}
          width={chartWidth}
          slotProps={{ legend: { hidden: true } }}
          margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
        />

        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: '#1B1E21',
            color: 'white',
            padding: '8px 12px',
            borderRadius: '6px',
            fontSize: percentageFontSize,
            fontWeight: 'bold',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
            zIndex: 1,
          }}
        >
          {directSalesPercentage}%
        </Box>
      </Box>

      {/* Custom Legend */}
      <Box sx={{ width: '100%', marginTop: `${padding}px`, display: 'flex', flexDirection: 'column', gap: `${legendGap}px` }}>
        {data.map((item) => (
          <Box
            key={item.label}
            sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Box sx={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: item.color }} />
              <Typography variant="body1" sx={{  fontSize: isXs ? 12 : isSm ? 13 : 14 }}>
                {item.label}
              </Typography>
            </Box>
            <Typography
              variant="body1"
              sx={{ fontWeight: 'bold', fontSize: isXs ? 12 : isSm ? 13 : 14 }}
            >
              ${item.value.toFixed(2)}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
