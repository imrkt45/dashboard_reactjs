import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

// Icons
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import MenuBookOutlinedIcon from "@mui/icons-material/MenuBookOutlined";
import { useTheme } from '@mui/material/styles';




const listItemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

const MotionListItemButton = motion(ListItemButton);

const SidebarDashboard = () => {
    const theme = useTheme();
  const [activeDashboard, setActiveDashboard] = useState("Default");
  const handleDashboardClick = (name) => {
    setActiveDashboard(name);
  };
  const dashboardItems = [
    { name: "Default", icon: <DashboardOutlinedIcon sx={{ fontSize: 20,color: theme.palette.rightSideText.primary, }} /> },
    { name: "eCommerce", icon: <MailOutlineIcon sx={{ fontSize: 20,color: theme.palette.rightSideText.primary, }} /> },
    { name: "Projects", icon: <FolderOutlinedIcon sx={{ fontSize: 20,color: theme.palette.rightSideText.primary, }} /> },
    { name: "Online Courses", icon: <MenuBookOutlinedIcon sx={{ fontSize: 20,color: theme.palette.rightSideText.primary, }} /> },
  ];

  const commonListItemButtonStyles = {
        borderRadius: 1.5,
        mb: 0.5,
        transition: "all 150ms ease-in-out",
        "&:hover": {
            transform: "translateX(4px)",
        },
    };

  return (
    <Box>
      <Typography

        sx={{
          color:theme.palette.rightSideText.secondary,
          fontWeight: "400",
          textTransform: "none",
          display: "block",
          fontSize: "14px",
          mt: 2,
          mb: 1,
          px: 3,
        }}
      >
        Dashboards
      </Typography>

      <List dense sx={{ px: 1 }}>
        {dashboardItems.map((item) => {
          const isActive = activeDashboard === item.name;
          return (
            <MotionListItemButton
              key={item.name}
              variants={listItemVariants}
              selected={isActive}
              onClick={() => handleDashboardClick(item.name)}
              sx={{
                ...commonListItemButtonStyles,
                position: "relative",
                color: isActive ? "text.primary" : "text.secondary",
                bgcolor: isActive ? "#f5f5f5" : "transparent",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  top: "50%",
                  transform: "translateY(-50%)",
                  height: "20px",
                  width: "4px",
                  bgcolor: "black",
                  borderRadius: "4px",
                  display: isActive ? "block" : "none",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "inherit" }}>
                {!isActive && <ChevronRightIcon sx={{ fontSize: 16, color: theme.palette.rightSideText.secondary, }} />}
              </ListItemIcon>
              <ListItemIcon
                sx={{ minWidth: 36, ml: isActive ? 0 : -2 }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.name}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "14px",
                      fontWeight: isActive ? "400" : "400",
                      color: theme.palette.rightSideText.primary,
                    },
                  },
                }}
              />
            </MotionListItemButton>
          );
        })}
      </List>
    </Box>

  )
};

export default SidebarDashboard;
