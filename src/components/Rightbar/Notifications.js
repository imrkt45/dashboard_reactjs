import React from "react";
import { Box, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, useMediaQuery, useTheme } from "@mui/material";
import BugReportIcon from "@mui/icons-material/BugReport";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import RssFeedIcon from "@mui/icons-material/RssFeed";


const Notifications = () => {
  const items = [
    { icon: <BugReportIcon sx={{ color: "#0288d1" }} />, text: "You have a bug that needs...", time: "Just now" },
    { icon: <PersonAddIcon sx={{ color: "#6d4c41" }} />, text: "New user registered", time: "59 minutes ago" },
    { icon: <BugReportIcon sx={{ color: "#0288d1" }} />, text: "You have a bug that needs...", time: "12 hours ago" },
    { icon: <RssFeedIcon sx={{ color: "#0288d1" }} />, text: "Andi Lane subscribed to you", time: "Today, 11:59 AM" },
  ];

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // <600px

  return (
    <Box mb={3}>

      <Typography fontSize="14px" fontWeight="600" gutterBottom color={theme.palette.rightSideText.primary}>
        Notifications
      </Typography>

      <List>
        {items.map((item, i) => (
          <ListItem key={i} sx={{ px: 0 }}>
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: "#e3f2fd", width: 24, height: 24 }}>
                {item.icon}
              </Avatar>
            </ListItemAvatar>

            {!isMobile && (
              <ListItemText
                primary={item.text}
                secondary={item.time}
                slotProps={{
                  primary: { sx: { fontWeight: 400, fontSize: "14px" } },
                  secondary: { sx: { fontWeight: 400, fontSize: "12px", color: "text.secondary" } },
                }}
              />
            )}
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

export default Notifications;
