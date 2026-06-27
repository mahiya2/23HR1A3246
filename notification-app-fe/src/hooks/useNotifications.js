import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { logger } from "../utils/logger";

export function useNotifications(page = 1, limit = 10, notificationType = "") {
  const [notifications, setNotifications] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        setLoading(true);

        const data = await fetchNotifications({
          page,
          limit,
          notification_type: notificationType,
        });

        setNotifications(data.notifications || []);
        setTotal(data.total || 0);

        logger.info("Notifications Loaded");
      } catch (err) {
        logger.error("Loading Failed", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadNotifications();
  }, [page, limit, notificationType]);

  const markAsViewed = (id) => {
    setNotifications((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, viewed: true }
          : item
      )
    );
  };

  return {
    notifications,
    total,
    totalPages: Math.ceil(total / limit),
    loading,
    error,
    markAsViewed,
  };
}