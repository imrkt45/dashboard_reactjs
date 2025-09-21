import React, { useState } from "react";
import { Box } from "@mui/material";
import Header from "./header";
import Sidebar from "./Sidebar/index";
import Notifications from "./Rightbar/Notifications";
import Activities from "./Rightbar/Activities";
import Contacts from "./Rightbar/Contacts";
import { motion } from "framer-motion";
import { useTheme } from '@mui/material/styles';
// import Sidebar from "../slider";

const headerHeight = 64;

export default function MainLayout({ children }) {


  const [rightbarOpen, setRightbarOpen] = useState(true);
  const theme = useTheme();
  const sidebarWidth = 14.7;
  const rightbarWidth = 19.4;
  const mainWidth = rightbarOpen
    ? 100 - sidebarWidth - rightbarWidth
    : 100 - sidebarWidth;

  return (
    <Box sx={{ display: "flex", height: "100vh", width: "100%" }}>
      <Box sx={{ width: `${sidebarWidth}%`, flexShrink: 0 }}>
        <Sidebar />
      </Box>
      <motion.div
        initial={{ width: `${100 - sidebarWidth}%` }}
        animate={{ width: `${mainWidth}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ display: "flex", flexDirection: "column", flexShrink: 0 }}
      >
        <Header toggleRightbar={() => setRightbarOpen(!rightbarOpen)} />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            backgroundColor: theme.palette.background.default,
            minHeight: `calc(100vh - ${headerHeight}px)`,
            overflowY: "auto",
            overflowX: "auto",
          }}
        >
          {children}
        </Box>
      </motion.div>

      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: rightbarOpen ? 0 : "100%" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          width: `${rightbarWidth}%`,
          height: "100vh",
          backgroundColor: theme.palette.background.default,
          overflowY: "auto",
          zIndex: 1300,
        }}
      >
        <Box sx={{ p: 2 }}>
          <Notifications />
          <Activities />
          <Contacts />
        </Box>
      </motion.div>
    </Box>
  );
}
