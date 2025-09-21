import { Box, Typography, Avatar } from "@mui/material";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import { useTheme } from '@mui/material/styles';


const SidebarHeader = () => {
   const theme = useTheme();
  return (
    <Box sx={{ p: 2, display: "flex", alignItems: "center", mt: 1, mb: 1 }}>
      <Avatar
        variant="rounded"
        sx={{ width: 28, height: 28, mr: 1.5, bgcolor: theme.palette.background.default, }}
      >
        <PersonOutlineOutlinedIcon sx={{ color: "#555" }} />
      </Avatar>
      <Typography variant="h6" sx={{ fontWeight: "bold", fontSize: "1.1rem", color:theme.palette.text.primary}}>
        ByeWind
      </Typography>
    </Box>
  )
};

export default SidebarHeader;
