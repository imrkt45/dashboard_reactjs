import React from 'react';
import { Card, Box, Typography, useTheme, useMediaQuery } from '@mui/material';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

const chartData = [
  { name: 'Jan', current: 12, previous: 7 },
  { name: 'Feb', current: 8, previous: 17 },
  { name: 'Mar', current: 12, previous: 12 },
  { name: 'Apr', current: 15, previous: 10 },
  { name: 'May', current: 20, previous: 12 },
  { name: 'Jun', current: 19, previous: 23 },
];

const RevenueChart = () => {
  const theme = useTheme();

  const isXs = useMediaQuery(theme.breakpoints.down('sm'));
  const isSm = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isMdUp = useMediaQuery(theme.breakpoints.up('md')); 

  const chartHeight = isXs ? 220 : isSm ? 250 : isMdUp ? 300 : 270;
  const legendGap = isXs ? 1.5 : isSm ? 2.5 : isMdUp ? 3 : 2;
  const headerDirection = isXs ? 'column' : 'row';
  const headerAlign = isXs ? 'flex-start' : 'center';
  const fontSizeLabel = isXs ? 10 : isSm ? 12 : isMdUp ? 14 : 12;
  const titleFontSize = isXs ? '13px' : isSm ? '15px' : isMdUp ? '18px' : '17px';
  const lineStrokeWidth = isXs ? 2 : isSm ? 2.5 : isMdUp ? 3 : 2.5;
  const chartMargin = isXs
    ? { top: 20, right: 20, left: -20, bottom: 5 }
    : { top: 20, right: 30, left: -20, bottom: 5 };

  const CustomLegend = () => (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: legendGap,
        flexWrap: 'wrap', 
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box
          sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'text.primary', mr: 1 }}
        />
        <Typography variant="body2" sx={{ fontWeight: 400, fontSize: fontSizeLabel, color: 'text.secondary' }}>
          Current Week{' '}
          <Typography component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
            $58,211
          </Typography>
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box
          sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'rgba(160, 196, 255, 1)', mr: 1 }}
        />
        <Typography variant="body2" sx={{ fontWeight: 400, fontSize: fontSizeLabel, color: 'text.secondary' }}>
          Previous Week{' '}
          <Typography component="span" sx={{ fontWeight: 600, color: 'text.primary' }}>
            $68,768
          </Typography>
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Card
      sx={{
        borderRadius: '16px',
        boxShadow: 'none',
        bgcolor: 'white',
        p: 2,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor:theme.palette.background.card,
      }}
    >

      <Box
        sx={{
          display: 'flex',
          flexDirection: headerDirection,
          alignItems: headerAlign,
          justifyContent: 'space-between',
          px: 2,
          pb: 2,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 'bold', fontSize: titleFontSize,marginRight:'10px' }}>
          Revenue
        </Typography>
        <CustomLegend />
      </Box>

      <Box sx={{ flexGrow: 1, height: chartHeight }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={chartMargin}>
            <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              padding={{ left: 20, right: 20 }}
              tick={{ fill: theme.palette.rightSideText.secondary, fontSize: fontSizeLabel }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `${value}M`}
              tick={{ fill: theme.palette.rightSideText.secondary, fontSize: fontSizeLabel }}
              domain={[0, 30]}
            />

            <Line
              type="monotone"
              dataKey="current"
              stroke="#000000"
              strokeWidth={lineStrokeWidth}
              strokeDasharray="5 5"
              dot={false}
              name="Current Week"
            />
            <Line
              type="monotone"
              dataKey="previous"
              stroke="#a0c4ff" 
              strokeWidth={lineStrokeWidth}
              dot={false}
              name="Previous Week"
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Card>
  );
};

export default RevenueChart;