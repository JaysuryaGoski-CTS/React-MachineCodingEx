import { Button, Stack } from "@mui/material";
import { useNotification } from "./NotificationContext";

export default function DemoNotification() {
  const { showNotification } = useNotification();

  return (
    <Stack spacing={2} direction={"row"}>
      <Button
        variant="contained"
        color="success"
        onClick={() => showNotification("Operation successfull!", "success")}
      >
        Show success
      </Button>
      <Button
        variant="contained"
        color="error"
        onClick={() => showNotification("Something went wrong!", "error")}
      >
        Show Error
      </Button>
      <Button
        variant="contained"
        color="warning"
        onClick={() => showNotification("This is warning!", "warning")}
      >
        Show Warning
      </Button>
      <Button
        variant="contained"
        color="info"
        onClick={() => showNotification("Here's some info!", "info")}
      >
        Show Info
      </Button>
    </Stack>
  );
}
