import axiosClient from "@/lib/axios";
import { notificationApiEndpoint } from "../constant/endpoint";

export const getListNotificationApi = (params?: {
  limit?: number;
  cursor?: string;
}) => {
  return axiosClient.getInfinite(`${notificationApiEndpoint.LIST}`, {
    params,
  });
};

export const getNotificationUnReadCountApi = () => {
  return axiosClient.get<{ count: number }>(
    `${notificationApiEndpoint.UNREAD_COUNT}`,
  );
};
