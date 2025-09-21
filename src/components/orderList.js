import React, { useState } from 'react';
import {
    Box,
    Typography,
    Avatar,
    IconButton,
    Menu,
    MenuItem,
} from '@mui/material';
import {
    MoreVert as MoreVertIcon,
    CalendarToday as CalendarTodayIcon,
} from '@mui/icons-material';
import ModalBasic from './ModalBasic';
import CustomDataGrid from './CustomDataGrid';
import { useTheme } from '@mui/material/styles';


const initialRows = [
    { id: 'CM9801', user: 'Natali Craig', avatar: '/static/images/avatar/1.jpg', project: 'Landing Page', address: 'Meadow Lane Oakland', date: 'Just now', status: 'In Progress' },
    { id: 'CM9802', user: 'Kate Morrison', avatar: '/static/images/avatar/2.jpg', project: 'CRM Admin pages', address: 'Larry San Francisco', date: 'A minute ago', status: 'Complete' },
    { id: 'CM9803', user: 'Drew Cano', avatar: '/static/images/avatar/3.jpg', project: 'Client Project', address: 'Bagwell Avenue Ocala', date: '1 hour ago', status: 'Pending' },
    { id: 'CM9804', user: 'Orlando Diggs', avatar: '/static/images/avatar/4.jpg', project: 'Admin Dashboard', address: 'Washburn Baton Rouge', date: 'Yesterday', status: 'Approved' },
    { id: 'CM9805', user: 'Andi Lane', avatar: '/static/images/avatar/5.jpg', project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2023', status: 'Rejected' },
    { id: 'CM9835', user: 'Andi Lane', avatar: '/static/images/avatar/5.jpg', project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2023', status: 'Rejected' },
    { id: 'CM9855', user: 'Andi Lane', avatar: '/static/images/avatar/5.jpg', project: 'App Landing Page', address: 'Nest Lane Olivette', date: 'Feb 2, 2023', status: 'Rejected' },
];

const getStatusChip = (params) => {
    const status = params.value;

    const statusMap = {
        'Complete': { color: 'rgba(74, 167, 133, 1)' },
        'In Progress': { color: 'rgba(138, 140, 217, 1)' },
        'Pending': { color: 'rgba(89, 168, 212, 1)' },
        'Approved': { color: 'rgba(255, 197, 85, 1)' },
        'Rejected': { color: 'red' },
    };

    const color = statusMap[status]?.color || 'grey';

    return (
        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'flex-start' }}>
            <Box
                component="span"
                sx={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    backgroundColor: color,
                    mr: 1,
                }}
            />
            <Typography fontWeight={400} fontSize={'12px'} sx={{ color: color }}>
                {status}
            </Typography>
        </Box>
    );
};



export default function OrderListPage() {
    const theme = useTheme();
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedRow, setSelectedRow] = useState(null);
    const [openModal, setOpenModal] = useState(false);
    const handleMenuOpen = (event, row) => {
        setAnchorEl(event.currentTarget);
        setSelectedRow(row);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleView = () => {
        setOpenModal(true);
        handleMenuClose();
    };

    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedRow(null);
    };

    const columns = [
        {
            field: 'id', headerName: 'Order Id', align: 'left', headerAlign: 'left', flex: 1,

            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', width: '100%' }} >
                    <Typography fontWeight={400} fontSize={'12px'} color={theme.palette.tableRow.primary}>{params.value}</Typography>
                </Box>
            ),
        },
        {
            field: 'user',
            headerName: 'User',
            // width: 220,
            flex: 1,
            align: 'left',
            headerAlign: 'left',
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', width: '100%' }}>
                    <Avatar src={params.row.avatar} sx={{ width: 24, height: 24, mr: 1 }} />
                    <Typography fontWeight={400} fontSize={'12px'} color={theme.palette.tableRow.primary}>{params.value}</Typography>
                </Box>
            ),
        },
        {
            field: 'project',
            flex: 1,
            //  width: 220, 
            headerName: 'Project', align: 'left', headerAlign: 'left',
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', width: '100%' }}>
                    <Typography fontWeight={400} fontSize={'12px'} color={theme.palette.tableRow.primary}>{params.value}</Typography>
                </Box>
            ),


        },
        {
            field: 'address',
            // width: 220,
            flex: 1,
            headerName: 'Address', align: 'left', headerAlign: 'left',

            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', width: '100%' }}>
                    <Typography fontWeight={400} fontSize={'12px'} color={theme.palette.tableRow.primary}>{params.value}</Typography>
                </Box>
            ),
        },
        {
            field: 'date',
            headerName: 'Date',
            // width: 150,'
            flex: 1,
            align: 'left',
            headerAlign: 'left',
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', width: '100%' }}>
                    <CalendarTodayIcon sx={{ fontSize: 16, mr: 0.5 }} />
                    <Typography fontWeight={400} fontSize={'12px'} color={theme.palette.tableRow.primary}>{params.value}</Typography>
                </Box>
            ),
        },
        {
            field: 'status',
            headerName: 'Status',
            // width: 120,
            flex: 1,
            align: 'left',
            headerAlign: 'left',
            renderCell: getStatusChip,
        },
        {
            field: 'actions',
            headerName: ' ',
            // width: 60,
            flex: 1,
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            align: 'center',
            headerAlign: 'center',
            renderCell: (params) => (
                <>
                    <IconButton size="small" onClick={(e) => handleMenuOpen(e, params.row)}>
                        <MoreVertIcon />
                    </IconButton>
                </>
            ),
        },
    ];
    return (
        <Box sx={{ p: 3, borderRadius: 2, bgcolor: theme.palette.background.default }}>
            <Box marginBottom={2}>  
                 <Typography sx={{fontSize:'14', fontWeight:600}}>
                OrderList
            </Typography>
            </Box>

            <CustomDataGrid
                rows={initialRows}
                columns={columns}
                checkbox={true}
                pagination={true}
                toolbar={true}
            // bordercolor={false}
            />
            <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
                <MenuItem onClick={handleView}>View</MenuItem>
            </Menu>

            <ModalBasic open={openModal} handleClose={handleCloseModal} row={selectedRow} />
        </Box>
    );
}
