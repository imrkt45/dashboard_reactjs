import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  InputBase,
  Box,
  Divider,
  Typography,
  Menu,
  MenuItem,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { useColorMode } from "../theme";
import { useLocation } from "react-router-dom";

import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import SearchIcon from "@mui/icons-material/Search";
import AppsOutlinedIcon from "@mui/icons-material/AppsOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import RefreshOutlinedIcon from "@mui/icons-material/RefreshOutlined";
import NotificationsActiveOutlinedIcon from "@mui/icons-material/NotificationsActiveOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import MoreVertIcon from "@mui/icons-material/MoreVert"; // menu icon

const Header = ({ toggleRightbar }) => {
  const theme = useTheme();
  const { toggleColorMode } = useColorMode();
  const location = useLocation();
  const isOrders = location.pathname.endsWith("orders");

 
  const [anchorEl, setAnchorEl] = useState(null);
  const handleOpenMenu = (e) => setAnchorEl(e.currentTarget);
  const handleCloseMenu = () => setAnchorEl(null);

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        bgcolor: theme.palette.background.default,
        borderBottom: "1px solid",
        borderColor: theme.palette.divider,
        width: "100%",
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          minHeight: "64px !important",
          px: { xs: 1, sm: 2 },
        }}
      >
      
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        
          <IconButton
            edge="start"
            color="inherit"
            sx={{
              display: { xs: "flex", md: "none" }, // show on xs & sm
              "&:hover": { bgcolor: "action.hover" },
            }}
          >
            <GridViewOutlinedIcon
              sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }}
            />
          </IconButton>

         
          <IconButton
            color="inherit"
            sx={{
              display: { xs: "none", md: "flex" }, // show only md+
              "&:hover": { bgcolor: "action.hover" },
            }}
          >
            <StarBorderOutlinedIcon
              sx={{ fontSize: 22, color: theme.palette.headerIcon.primary }}
            />
          </IconButton>

        
          <Typography
            variant="body2"
            sx={{ color: "text.secondary", display: { xs: "none", md: "block" } }}
          >
            Dashboards
          </Typography>
          <Divider
            orientation="vertical"
            flexItem
            sx={{
              height: 16,
              alignSelf: "center",
              mx: 1,
              display: { xs: "none", md: "block" },
            }}
          />
          <Typography
            variant="body2"
            sx={{ fontWeight: "bold", color: "text.primary" }}
          >
            {isOrders ? "Orderlist" : "Default"}
          </Typography>
        </Box>

       
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            flexShrink: 0,
          }}
        >
        
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              px: 1,
              py: 0.5,
              flex: 1,
              maxWidth: "60vw",
            }}
          >
            <SearchIcon sx={{ color: "text.secondary", fontSize: 20 }} />
            <InputBase
              placeholder="Search..."
              sx={{ ml: 1, flex: 1, fontSize: "0.875rem" }}
            />
          </Box>

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              p: "2px 4px",
              width: 250,
            }}
          >
            <IconButton sx={{ p: "8px" }} aria-label="search" disabled>
              <SearchIcon sx={{ color: "text.secondary", fontSize: 20 }} />
            </IconButton>
            <InputBase
              placeholder="Search..."
              sx={{ ml: 1, flex: 1, fontSize: "0.875rem" }}
            />
          </Box>

        
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
            <IconButton onClick={toggleColorMode}>
              {theme.palette.mode === "dark" ? (
                <LightModeOutlinedIcon sx={{ fontSize: 22 }} />
              ) : (
                <DarkModeOutlinedIcon sx={{ fontSize: 22 }} />
              )}
            </IconButton>
            <IconButton>
              <RefreshOutlinedIcon sx={{ fontSize: 22 }} />
            </IconButton>
            <IconButton onClick={toggleRightbar}>
              <NotificationsActiveOutlinedIcon sx={{ fontSize: 22 }} />
            </IconButton>
            <IconButton>
              <AppsOutlinedIcon sx={{ fontSize: 22 }} />
            </IconButton>
          </Box>

         
          <Box sx={{ display: { xs: "flex", md: "none" } }}>
            <IconButton onClick={handleOpenMenu}>
              <MoreVertIcon sx={{ fontSize: 24 }} />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleCloseMenu}
            >
              <MenuItem onClick={toggleColorMode}>
                {theme.palette.mode === "dark" ? (
                  <LightModeOutlinedIcon sx={{ mr: 1 }} />
                ) : (
                  <DarkModeOutlinedIcon sx={{ mr: 1 }} />
                )}
                Toggle Theme
              </MenuItem>
              <MenuItem>
                <RefreshOutlinedIcon sx={{ mr: 1 }} /> Refresh
              </MenuItem>
              <MenuItem onClick={toggleRightbar}>
                <NotificationsActiveOutlinedIcon sx={{ mr: 1 }} /> Notifications
              </MenuItem>
              <MenuItem>
                <AppsOutlinedIcon sx={{ mr: 1 }} /> Apps
              </MenuItem>
            </Menu>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
