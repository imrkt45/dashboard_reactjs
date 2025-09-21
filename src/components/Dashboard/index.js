import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import KpiCard from './KpiCard';
import ProjectionsChart from './ProjectionsChart';
import RevenueChart from './RevenueChart';
import RevenueByLocation from './RevenueByLocation';
import TopProductsTable from './TopProductsTable';
import TotalSalesChart from './TotalSalesChart';
import { useTheme } from '@mui/material/styles';


const DashboardPage = () => {
    const theme = useTheme();
  const kpis = [
    { title: 'Customers', value: '3,781', change: '+11.01%', bgColor: 'rgba(227, 245, 255, 1)',flag:1 },
    { title: 'Orders', value: '1,219', change: '-0.03%', bgColor: theme.palette.background.card,flag:0 },
    { title: 'Revenue', value: '$695', change: '+15.03%', bgColor: theme.palette.background.card,flag:0 },
    { title: 'Growth', value: '30.1%', change: '+6.08%', bgColor: 'rgba(229, 236, 246, 1)',flag:1 },
  ];
  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', p: { xs: 2, sm: 3, md: 4 } }}>
      <Typography
        sx={{
          mb: { xs: 2, sm: 3 },
          fontWeight: 600,
          fontSize: { xs: '12px', sm: '14px', md: '16px' },
        }}
      >
        eCommerce
      </Typography>
      <Grid container spacing={{ xs: 2, sm: 3, md: 4 }}>
        {kpis.map((kpi, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <KpiCard title={kpi.title} value={kpi.value} change={kpi.change} bgColor={kpi.bgColor} flag={kpi.flag} />
          </Grid>
        ))}
        <Grid item xs={12} md={5} lg={4}>
          <RevenueChart />
        </Grid>
        <Grid item xs={12} md={5} lg={4}>
          <ProjectionsChart />
        </Grid>
          <Grid item xs={12} md={5} lg={4}>
          <RevenueByLocation />
        </Grid>
        <Grid item xs={12} md={5} lg={4}>
          <TopProductsTable />
        </Grid>
      
        <Grid item xs={12} md={5} lg={4}>
          <TotalSalesChart />
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardPage;
