import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
    Collapse,
    Box
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import AccountBoxOutlinedIcon from "@mui/icons-material/AccountBoxOutlined";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import ChatBubbleOutlineOutlinedIcon from "@mui/icons-material/ChatBubbleOutlineOutlined";
import { useTheme } from '@mui/material/styles';
const listContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.05 },
    },
};


const listItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
};

const MotionListItemButton = motion(ListItemButton);

const SidebarPagePart = () => {
     const [pagesOpen, setPagesOpen] = useState(true);
    const theme = useTheme();
    const pageItems = [
        { name: "Account", icon: <PeopleOutlineOutlinedIcon sx={{ fontSize: 20,color:theme.palette.rightSideText.primary, }} /> },
        { name: "Corporate", icon: <BusinessOutlinedIcon sx={{ fontSize: 20,color:theme.palette.rightSideText.primary }} /> },
        { name: "Blog", icon: <ArticleOutlinedIcon sx={{ fontSize: 20,color:theme.palette.rightSideText.primary }} /> },
        { name: "Social", icon: <ChatBubbleOutlineOutlinedIcon sx={{ fontSize: 20,color:theme.palette.rightSideText.primary }} /> },
    ];

    const commonListItemButtonStyles = {
        borderRadius: 1.5,
        mb: 0.5,
        transition: "all 150ms ease-in-out",
        "&:hover": {
            // bgcolor: "#f5f5f5",
            transform: "translateX(4px)",
        },
    };

    return (
        <Box >
            <Typography

                sx={{
                    color: theme.palette.rightSideText.secondary,
                    fontWeight: "400",
                    textTransform: "none",
                    display: "block",
                    mt: 2,
                    mb: 1,
                    px: 3,
                    fontSize: "14px"
                }}
            >
                Pages
            </Typography>

            <List dense sx={{ px: 1 }}>
                <MotionListItemButton
                    variants={listItemVariants}
                    onClick={() => setPagesOpen(!pagesOpen)}
                    sx={{ ...commonListItemButtonStyles }}
                >
                    <ListItemIcon sx={{ minWidth: 36 }}>
                        <ChevronRightIcon
                            sx={{
                                fontSize: 16,
                                transform: pagesOpen ? "rotate(90deg)" : "rotate(0deg)",
                                transition: "transform 150ms ease-in-out",
                                color:theme.palette.rightSideText.secondary
                            }}
                        />
                    </ListItemIcon>
                    <ListItemIcon sx={{ minWidth: 36, ml: -2}}>
                        <AccountBoxOutlinedIcon sx={{ fontSize: 20, color: theme.palette.rightSideText.primary }} />
                    </ListItemIcon>
                    <ListItemText
                        primary="User Profile"
                        slotProps={{ primary: { sx: { fontSize: "14px", fontWeight: "400", color: theme.palette.rightSideText.primary } } }}
                    />
                </MotionListItemButton>
                <Collapse in={pagesOpen} timeout="auto" unmountOnExit>
                    <motion.div
                        variants={listContainerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <List component="div" disablePadding dense>
                            {["Overview", "Projects", "Campaigns", "Documents", "Followers"].map(
                                (text) => (
                                    <MotionListItemButton
                                        key={text}
                                        variants={listItemVariants}
                                        sx={{
                                            ...commonListItemButtonStyles,
                                            pl: 8.5,
                                            
                                        }}
                                    >
                                        <ListItemText
                                            primary={text}
                                            slotProps={{
                                                primary: {
                                                    sx: {
                                                        paddingLeft: "5px",
                                                        fontSize: "14px",
                                                        color: theme.palette.rightSideText.primary,
                                                        fontWeight: "400"
                                                    },
                                                },
                                            }}
                                        />
                                    </MotionListItemButton>
                                )
                            )}
                        </List>
                    </motion.div>
                </Collapse>
                {pageItems.map((item) => (
                    <MotionListItemButton
                        key={item.name}
                        variants={listItemVariants}
                        sx={{ ...commonListItemButtonStyles }}
                    >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            <ChevronRightIcon sx={{ fontSize: 16, color: theme.palette.rightSideText.secondary }} />
                        </ListItemIcon>
                        <ListItemIcon sx={{ minWidth: 36, ml: -2 }}>
                            {item.icon}
                        </ListItemIcon>
                        <ListItemText
                            primary={item.name}
                            slotProps={{
                                primary: { sx: { fontSize: "14px", fontWeight: "400", color: theme.palette.rightSideText.primary } },
                            }}
                        />
                    </MotionListItemButton>
                ))}
            </List>
        </Box>

    )
};

export default SidebarPagePart;
