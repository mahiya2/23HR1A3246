import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Button,
} from "@mui/material";

import { logger } from "../utils/logger";

export function NotificationCard({
  notification,
  onView,
}) {

  const handleView = () => {
    logger.info("Notification Viewed", notification);

    if (onView) {
      onView(notification.id);
    }
  };

  return (
    <Card
      elevation={4}
      sx={{
        borderRadius: 3,
        mb: 2,
      }}
    >
      <CardContent>

        <Stack
          direction="row"
          justifyContent="space-between"
          mb={2}
        >

          <Chip
            label={notification.type}
            color={
              notification.type === "Placement"
                ? "success"
                : notification.type === "Result"
                ? "warning"
                : "primary"
            }
          />

          <Typography variant="caption">
            {notification.timestamp}
          </Typography>

        </Stack>

        <Typography variant="h6">
          {notification.message}
        </Typography>

        <Stack
          direction="row"
          justifyContent="space-between"
          mt={3}
        >

          <Chip
            label={
              notification.viewed
                ? "Viewed"
                : "Unread"
            }
            color={
              notification.viewed
                ? "success"
                : "error"
            }
          />

          <Button
            variant="contained"
            disabled={notification.viewed}
            onClick={handleView}
          >
            {notification.viewed
              ? "Viewed"
              : "Mark Viewed"}
          </Button>

        </Stack>

      </CardContent>
    </Card>
  );
}