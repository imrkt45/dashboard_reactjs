import React from "react";
import { motion } from "framer-motion";
import {
  Drawer
} from "@mui/material";

import SidebarHeader from "./SidebarHeader";
import SidebarTabs from "./SidebarTabs";
import SidebarFavourites from "./favourites";
import SidebarDashboard from "./SidebarDashboard";
import SidebarPagePart from "./Page";
import { useTheme } from '@mui/material/styles';



const listContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};



const Sidebar = () => {
  const theme = useTheme();
  return (
  
    <Drawer
      variant="permanent"
      sx={{
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          borderRight: "1px transparent",
          bgcolor:  theme.palette.background.default,
        },
      }}
    >
      <SidebarHeader />
      <SidebarTabs />
      <motion.div
        variants={listContainerVariants}
        initial="hidden"
        animate="visible"
      >
       <SidebarFavourites/>
       <SidebarDashboard/>
      <SidebarPagePart/>
      </motion.div>
    </Drawer>
    // </Box>
  );
};

export default Sidebar;
