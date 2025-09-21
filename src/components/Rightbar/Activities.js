import React from "react";
import { Box, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, useMediaQuery, useTheme } from "@mui/material";

const Activities = () => {
  const items = [
    { img: "https://randomuser.me/api/portraits/lego/1.jpg", text: "You have a bug that needs...", time: "Just now" },
    { img: "https://randomuser.me/api/portraits/women/65.jpg", text: "Released a new version", time: "59 minutes ago" },
    { img: "https://randomuser.me/api/portraits/women/44.jpg", text: "Submitted a bug", time: "12 hours ago" },
    { img: "https://randomuser.me/api/portraits/men/32.jpg", text: "Modified A data in Page X", time: "Today, 11:59 AM" },
    { img: "https://randomuser.me/api/portraits/men/86.jpg", text: "Deleted a page in Project X", time: "Feb 2, 2023" },
  ];
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <Box>
      <Typography fontSize="14px" fontWeight="600" gutterBottom>
        Activities
      </Typography>
      <List sx={{ py: 0 }}>
        {items.map((item, i) => (
          <ListItem
            key={i}
            sx={{
              px: 0,
              py: 1.5,
              position: "relative",
              "&::after": {
                content: '""',
                display: i === items.length - 1 ? "none" : "block",
                position: "absolute",
                top: "65px",
                left: "12px",
                width: "1px",
                height: "24px",
                bgcolor: "divider",
              },
            }}
          >
            <ListItemAvatar>
              <Avatar src={item.img} sx={{ width: 24, height: 24 }} />
            </ListItemAvatar>
            {!isMobile && (
              <ListItemText
                primary={item.text}
                secondary={item.time}
                slotProps={{
                  primary: {
                    sx: {
                      fontWeight: 400,
                      fontSize: "14px",
                      color: "text.primary",
                    },
                  },
                  secondary: {
                    sx: {
                      fontWeight: 400,
                      fontSize: "12px",
                      color: "text.secondary",
                    },
                  },
                }}
              />
            )}
          </ListItem>
        ))}
      </List>
    </Box>
  );
};
export default Activities;