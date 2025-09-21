import { Box, Typography } from "@mui/material";
import { useTheme } from '@mui/material/styles';

const SidebarTabs = () => {
  const theme = useTheme();
  return(
  <Box
    sx={{
      display: "flex",
      mx: 2,
      justifyContent: "space-between",
      paddingRight: "40px",

    }}
  >
    <Typography

      sx={{
        fontWeight: "400",
        color: theme.palette.rightSideText.secondary,
        pb: 1,
        mr: 2,
        cursor: "pointer",
        fontSize: "14px",

      }}
    >
      Favorites
    </Typography>
    <Typography
      sx={{
        fontSize: "14px",
        fontWeight: "400",
        color: theme.palette.rightSideText.secondary,
        pb: 1,
        cursor: "pointer",
      }}
    >
      Recently
    </Typography>
  </Box>

)};

export default SidebarTabs;
