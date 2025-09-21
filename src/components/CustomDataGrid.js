import React from "react";
import {
    Box,
    TextField,
    InputAdornment,
} from "@mui/material"
import {
    DataGrid,
    Toolbar,
    ToolbarButton,
    FilterPanelTrigger,
} from '@mui/x-data-grid';
import {
    Add as AddIcon,
    Search as SearchIcon,
    SwapVert as SwapVertIcon,
    FilterList as FilterListIcon,
} from "@mui/icons-material";
import { useState } from "react";
import { useTheme } from '@mui/material/styles';



function CustomToolbar({ onSearch }) {
    const theme = useTheme();
    return (
        <Toolbar
            sx={{
                px: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: theme.palette.toolbar.primary,
                borderRadius: "8px",

            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <ToolbarButton color="primary" title="Add"><AddIcon sx={{ color: theme.palette.headerIcon.primary }} /></ToolbarButton>
                <ToolbarButton color="primary" title="Filter">
                    <FilterPanelTrigger>
                        <FilterListIcon sx={{ color: theme.palette.headerIcon.primary }} />
                    </FilterPanelTrigger>
                </ToolbarButton>
                <ToolbarButton color="primary" title="Sort"><SwapVertIcon sx={{ color: theme.palette.headerIcon.primary }} /></ToolbarButton>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <TextField
                    size="small"
                    placeholder="Search..."
                    onChange={(e) => onSearch?.(e.target.value)}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon color="action" />
                                </InputAdornment>
                            ),
                            sx: { borderRadius: 2, py: 0.25 },
                        },
                    }}
                />
            </Box>
        </Toolbar>
    );
}

export default function CustomDataGrid({
    rows = [],
    columns = [],
    checkbox = false,
    pagination = true,
    toolbar = true,
    bordercolor = true,
    bgColor = false
}) {
    const [filteredRows, setFilteredRows] = useState(rows);
    const theme = useTheme();
    const handleSearch = (searchText) => {
        const filtered = rows.filter((row) =>
            Object.values(row).some((val) =>
                String(val).toLowerCase().includes(searchText.toLowerCase())
            )
        );
        setFilteredRows(filtered);
    };

    return (
        <Box >

            <DataGrid
                rows={filteredRows}
                columns={columns}
                checkboxSelection={checkbox}
                disableRowSelectionOnClick
                hideFooterPagination={!pagination}
                initialState={
                    pagination
                        ? { pagination: { paginationModel: { page: 0, pageSize: 5 } } }
                        : undefined
                }
                pageSizeOptions={pagination ? [5, 10, 20] : []}
                pagination={pagination}

                slots={{ toolbar: CustomToolbar }}

                slotProps={{ toolbar: { onSearch: handleSearch }, baseCheckbox: { size: "small" } }}

                showToolbar={toolbar}
                sx={{
                    height: 'auto',
                    border: "none",
                    '& .MuiDataGrid-columnHeaders': {
                        borderBottom: '1px solid #f0f0f0',
                        textAlign: 'center',
                    },
                    '& .MuiDataGrid-columnHeader': {
                         ...(bgColor && { backgroundColor: theme.palette.background.card })
                    },
                    '& .MuiDataGrid-columnHeaderTitle': {
                        fontSize: '12px',
                        fontWeight: 400,
                        color: theme.palette.tableColumn.primary,
                    },
                    '& .MuiDataGrid-cell': {
                        borderBottom: "none",
                        borderColor: bordercolor ? 'rgba(28, 28, 28, 0.05)' : 'transparent',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        ...(bgColor && { backgroundColor: theme.palette.background.card })

                    },
                    '& .MuiDataGrid-cell[data-field="user"]': {
                        justifyContent: 'flex-start',
                    },
                    '& .MuiDataGrid-panel': {
                        backgroundColor: 'white',
                        boxShadow: 3,
                        borderRadius: 1,
                        p: 2,
                    },
                    '& .MuiCheckbox-root': {
                        padding: '0px',
                        transform: 'scale(0.8)',
                        color: theme.palette.tableColumn.primary,
                    },

                    '& .MuiCheckbox-root.Mui-checked': {
                        color: theme.palette.checkbox.primary,
                    },

                    '& .MuiCheckbox-root.MuiCheckbox-indeterminate': {
                        color: theme.palette.checkbox.primary,
                    },

                    '& .MuiCheckbox-root:hover': {
                        backgroundColor: 'rgba(28, 28, 28, 0.04)',
                    },

                    '& .MuiDataGrid-footerContainer': {
                        ...(bgColor && { backgroundColor: theme.palette.background.card })
                    },
                    '--DataGrid-overlayHeight': '300px',
                }}
            />
        </Box>
    );
}