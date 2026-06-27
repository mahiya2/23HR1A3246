
import { logger } from "../utils/logger";
import {
  Box,
  Typography,
  Stack,
} from "@mui/material";

import { NotificationCard } from "../components/NotificationCard";
import { prioritySort } from "../utils/prioritySort";
import { useNotifications } from "../hooks/useNotifications";

export function PriorityInbox() {
  const { notifications } = useNotifications();

  const priorityNotifications =
    prioritySort(notifications).slice(0, 10);

  return (
    <Box sx={{ maxWidth: 720, mx: "auto", p: 4 }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Priority Inbox
      </Typography>

      <Stack spacing={2}>
        {priorityNotifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
          />
        ))}
      </Stack>
    </Box>
  );
}