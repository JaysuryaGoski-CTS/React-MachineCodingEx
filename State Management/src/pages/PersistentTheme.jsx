import {
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Container,
} from "@mui/material";
import ThemeToggle from "../components/ThemeToggle";

export default function PersistentTheme() {
  return (
    <>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Dark Mode demo
          </Typography>
          <ThemeToggle />
        </Toolbar>
      </AppBar>
      <Container sx={{ mt: 4 }}>
        <Typography variant="body1">
          Toggle the dark mode using the button in the top right corner. Your
          preference will be saved!
        </Typography>
      </Container>
    </>
  );
}
