import { API_URL } from "@/constants/core";
import AUTH_API_ENDPOINT from "../../constants/endpoint";

export const useLoginGoogle = () => {
  return () => {
    window.location.href = `${API_URL}${AUTH_API_ENDPOINT.GOOGLE_LOGIN}`;
  };
};
