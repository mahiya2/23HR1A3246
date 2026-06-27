import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Stack,
} from "@mui/material";

import { Link, useLocation } from "react-router-dom";

export function Navbar() {
  const location = useLocation();

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          sx={{ flexGrow: 1 }}
        >
          Campus Notifications
        </Typography>

        <Stack direction="row" spacing={1}>
          <Button
            component={Link}
            to="/"
            variant={
              location.pathname === "/"
                ? "contained"
                : "text"
            }
            color="inherit"
          >
            Notifications
          </Button>

          <Button
            component={Link}
            to="/priority"
            variant={
              location.pathname === "/priority"
                ? "contained"
                : "text"
            }
            color="inherit"
          >
            Priority Inbox
          </Button>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}