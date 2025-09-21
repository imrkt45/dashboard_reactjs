import React from "react";
import { Box, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, useMediaQuery, useTheme } from "@mui/material";

const Contacts = () => {
  const contacts = [
    { name: "Natali Craig", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Drew Cano", img: "https://randomuser.me/api/portraits/men/55.jpg" },
    { name: "Orlando Diggs", img: "https://randomuser.me/api/portraits/men/33.jpg" },
    { name: "Andi Lane", img: "https://randomuser.me/api/portraits/women/68.jpg" },
    { name: "Kate Morrison", img: "https://randomuser.me/api/portraits/women/12.jpg" },
    { name: "Koray Okumus", img: "https://randomuser.me/api/portraits/men/89.jpg" },
  ];

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // <600px

  return (
    <Box>
      {/* Always show Contacts title */}
      <Typography fontSize="14px" fontWeight="600" gutterBottom>
        Contacts
      </Typography>

      <List>
        {contacts.map((c, i) => (
          <ListItem key={i} sx={{ px: 0 }}>
            <ListItemAvatar>
              <Avatar src={c.img} sx={{ width: 24, height: 24 }} />
            </ListItemAvatar>

            {/* Show name only on tablet/desktop */}
            {!isMobile && (
              <ListItemText
                primary={c.name}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: "14px",
                      fontWeight: 400,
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

export default Contacts;
