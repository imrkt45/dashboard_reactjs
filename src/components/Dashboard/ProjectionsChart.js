import * as React from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { Typography, Box, useTheme, useMediaQuery } from '@mui/material';
import { axisClasses } from '@mui/x-charts';

export default function ProjectionsVsActualsChart() {
  const theme = useTheme();

  const isXs = useMediaQuery(theme.breakpoints.down('sm')); 
  const isSm = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isMdUp = useMediaQuery(theme.breakpoints.up('md')); 

  const chartWidth = isXs ? 300 : isSm ? 400 : isMdUp ? 500 : 450;
  const chartHeight = isXs ? 200 : isSm ? 250 : isMdUp ? 300 : 270;
  const padding = isXs ? 10 : isSm ? 14 : isMdUp ? 20 : 18;
  const titleFontSize = isXs ? '13px' : isSm ? '15px' : isMdUp ? '18px' : '17px';
  const actuals = [16, 20, 17, 21, 14, 20];
  const projections = [4, 5, 4, 7, 4, 5];
  const xLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const actualsColor = 'rgba(102, 140, 178, 0.4)';
  const projectionsColor = 'rgba(102, 140, 178, 0.2)';

  const chartSetting = {
    yAxis: [
      {
        tickFormatter: (value) => `${value}M`,
      },
    ],
    width: chartWidth,
    height: chartHeight,
    sx: {
      [`.${axisClasses.left} .${axisClasses.label}`]: {
        transform: 'translate(-10px, 0)',
      },
      '.MuiChartsAxis-line': { stroke: 'none' },
      '.MuiChartsAxis-tick': { stroke: 'none' },
      '.MuiChartsAxis-tickLabel': { fill: '#555', fontSize: isXs ? 10 : isSm ? 12 : 14 },
      '.MuiChartsAxis-directionY .MuiChartsAxis-line': { stroke: 'none' },
      '.MuiChartsGrid-line': { stroke: 'none' },
    },
  };

  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.card,
        borderRadius: '12px',
        padding: `${padding}px`,
        display: 'inline-block',
      }}
    >
      <Typography
        variant="h5"
        component="h2"
        sx={{
          fontWeight: 'bold',
          marginBottom: `${padding}px`,
     fontSize: titleFontSize
        }}
      >
        Projections vs Actuals
      </Typography>
      <BarChart
        series={[
          {
            data: actuals,
            label: 'Actuals',
            color: actualsColor,
            stack: 'total',
          },
          {
            data: projections,
            label: 'Projections',
            color: projectionsColor,
            stack: 'total',
          },
        ]}
        xAxis={[{ data: xLabels, scaleType: 'band' }]}
        {...chartSetting}
      />
    </Box>
  );
}
