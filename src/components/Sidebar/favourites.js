import { motion } from "framer-motion";
import { List, ListItemButton, ListItemIcon, ListItemText,Box } from "@mui/material";
import CircleIcon from "@mui/icons-material/Circle";
import { useNavigate } from "react-router-dom";
import { useTheme } from '@mui/material/styles';

const listItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
};

const MotionListItemButton = motion(ListItemButton);

const SidebarFavourites = () => {
    const navigate = useNavigate();

    const commonListItemButtonStyles = {
        borderRadius: 1.5,
        mb: 0.5,
        transition: "all 150ms ease-in-out",
        "&:hover": {
            transform: "translateX(4px)",
        },
    };
    const theme = useTheme();
    const menuItems = [
        { text: "Overview", route: "/" },
        { text: "Projects", route: "/projects" },
        { text: "OrderList", route: "/orders" },
    ];

    return (
        <Box>
        <List dense sx={{ px: 1 }}>
            {menuItems.map((item) => (
                <MotionListItemButton
                    key={item.text}
                    variants={listItemVariants}
                    sx={{ ...commonListItemButtonStyles, color: theme.palette.rightSideText.primary, }}
                    onClick={() => navigate(item.route)}
                >
                    <ListItemIcon sx={{ minWidth: 20 }}>
                        <CircleIcon sx={{ fontSize: "6px", color: theme.palette.rightSideText.secondary }} />
                    </ListItemIcon>
                    <ListItemText
                        primary={item.text}
                        slotProps={{
                            primary: { sx: { fontSize: "14px", fontWeight: "400" } },
                        }}
                    />
                </MotionListItemButton>
            ))}
        </List>
        </Box>
    );
};

export default SidebarFavourites;
