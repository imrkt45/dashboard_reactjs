/* eslint-disable react/jsx-no-undef */
import React from 'react';
import { Card, CardHeader, Box, Typography } from '@mui/material';
import CustomDataGrid from '../CustomDataGrid';
import { useTheme } from '@mui/material/styles';



const rows = [
  { id: 1, name: 'ASOS Ridley High Waist', price: 79.49, quantity: 82, amount: 6518.18 },
  { id: 2, name: 'Marco Lightweight Shirt', price: 128.50, quantity: 37, amount: 4754.50 },
  { id: 3, name: 'Half Sleeve Shirt', price: 39.99, quantity: 64, amount: 2559.36 },
  { id: 4, name: 'Lightweight Jacket', price: 20.00, quantity: 184, amount: 3680.00 },
  { id: 5, name: 'Marco Shoes', price: 79.49, quantity: 64, amount: 1965.81 },
];

const TopProductsTable = () => {
    const theme = useTheme();

const columns = [
  {
    field: 'name',
    headerName:  "Name",
    flex: 1,
    // minWidth: 120,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <Typography
          fontWeight={400}
          fontSize={{ xs: '10px', sm: '12px', md: '14px' }}
         color={theme.palette.tableRow.primary}
        >
          {params.value}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'price',
    headerName: 'Price',
    flex:1,
    // width: 100,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <Typography
          fontWeight={400}
          fontSize={{ xs: '10px', sm: '12px', md: '14px' }}
         color={theme.palette.tableRow.primary}
        >
          ${params.value.toFixed(2)}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'quantity',
    headerName: 'Quantity',
    flex:1,
    // width: 100,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <Typography
          fontWeight={400}
          fontSize={{ xs: '10px', sm: '12px', md: '14px' }}
          color={theme.palette.tableRow.primary}
        >
          {params.value}
        </Typography>
      </Box>
    ),
  },
  {
    field: 'amount',
    headerName: 'Amount',
    flex: 1,
    // minWidth: 120,
    renderCell: (params) => (
      <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
        <Typography
          fontWeight={400}
          fontSize={{ xs: '10px', sm: '12px', md: '14px' }}
          color={theme.palette.tableRow.primary}
        >
          ${params.value.toLocaleString()}
        </Typography>
      </Box>
    ),
  },
];



  return (
    <Card
      sx={{
        borderRadius: '16px',
        bgcolor: theme.palette.background.card,
        width: '100%',
      }}
    >
      <CardHeader
        title="Top Selling Products"
        sx={{
          '& .MuiCardHeader-title': {
            fontSize: { xs: '13px', sm: '15px', md: '18px' },
            fontWeight: 600,
          },
        }}
      />
      <Box
        sx={{
          height: { xs: 300, sm: 350, md: 390 },
          width: '100%',
        }}
      >
        <CustomDataGrid
          rows={rows}
          columns={columns}
          pagination={true}
          checkbox={false}
          toolbar={false}
          bordercolor={false}
          bgColor={true}
        />
      </Box>
    </Card>
  );
};

export default TopProductsTable;
