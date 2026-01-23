import axiosClient from "@/lib/axios";
import FRIEND_API_ENDPOINT from "../constant/endpoint";
import {
  AcceptFriendApiBody,
  CancelFriendApiBody,
  RejectFriendApiBody,
  RequestFriendApiBody,
  UnfriendApiBody,
} from "../types/friend-api.types";

export const cancelFriendApi = (body: CancelFriendApiBody) => {
  return axiosClient.post(`${FRIEND_API_ENDPOINT.CANCEL}`, body);
};

export const requestFriendApi = (body: RequestFriendApiBody) => {
  return axiosClient.post(`${FRIEND_API_ENDPOINT.REQUEST}`, body);
};

export const requestFriendCountApi = () => {
  return axiosClient.get<{ count: number }>(
    `${FRIEND_API_ENDPOINT.REQUEST_COUNT}`,
  );
};

export const getListFriendApi = (params?: {
  limit?: number;
  cursor?: string;
}) => {
  return axiosClient.getInfinite(`${FRIEND_API_ENDPOINT.LIST}`, { params });
};

export const getListRequestFriendApi = (params?: {
  limit?: number;
  cursor?: string;
}) => {
  return axiosClient.getInfinite(`${FRIEND_API_ENDPOINT.LIST_REQUEST}`, {
    params,
  });
};

export const acceptFriendApi = (body: AcceptFriendApiBody) => {
  return axiosClient.post(`${FRIEND_API_ENDPOINT.ACCEPT}`, body);
};

export const rejectFriendApi = (body: RejectFriendApiBody) => {
  return axiosClient.post(`${FRIEND_API_ENDPOINT.REJECT}`, body);
};

export const unfriendApi = (body: UnfriendApiBody) => {
  return axiosClient.delete(`${FRIEND_API_ENDPOINT.UNFRIEND}`, {
    data: body,
  });
};
