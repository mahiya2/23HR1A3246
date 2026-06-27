import axios from "axios";
import { logger } from "../utils/logger";

const BASE_URL = "http://4.224.186.213/evaluation-service/notifications";

const TOKEN ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJmYXplZWxhbXVza2FuMTJAZ21haWwuY29tIiwiZXhwIjoxNzgyNTQ4OTMzLCJpYXQiOjE3ODI1NDgwMzMsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI4MGMzNjc3YS1lNWQwLTQ2YzktOWUxNy1mZmQzNzFhNjY0NmUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJtb29naW5pcGV0IGZhemVlbGEgbXVza2FuIiwic3ViIjoiN2QwNDg1YTctZDE4Yy00MDZkLThiOWEtNDJmNzkwNDc4NTg4In0sImVtYWlsIjoiZmF6ZWVsYW11c2thbjEyQGdtYWlsLmNvbSIsIm5hbWUiOiJtb29naW5pcGV0IGZhemVlbGEgbXVza2FuIiwicm9sbE5vIjoiMjNocjFhMzI0NiIsImFjY2Vzc0NvZGUiOiJhVGt5YnMiLCJjbGllbnRJRCI6IjdkMDQ4NWE3LWQxOGMtNDA2ZC04YjlhLTQyZjc5MDQ3ODU4OCIsImNsaWVudFNlY3JldCI6InBhbXFNclNHZ1pYV1lFTmQifQ.dlCpuDtfCo-aIdw7zLnIGRmwV2sA3v7WCWAwlTg5dd8";

export async function fetchNotifications({
  page = 1,
  limit = 10,
  notification_type = "",
} = {}) {
  try {
    logger.info("Fetching notifications");

    const response = await axios.get(BASE_URL, {
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
      params: {
        page,
        limit,
        notification_type:
          notification_type === "" ? undefined : notification_type,
      },
    });

    logger.info("Notifications fetched successfully");

   const notifications = (response.data.notifications || []).map((item) => ({
  id: item.ID,
  type: item.Type,
  message: item.Message,
  timestamp: item.Timestamp,
  viewed: false,
}));

return {
  notifications,
  total: response.data.total || notifications.length,
};
  } catch (error) {
    logger.error("Failed to fetch notifications", error);
    throw error;
  }
}