import axios from "axios";
import { API_URL, developmentAdminToken } from "@/constants/api";

const adminApi = axios.create({ baseURL: API_URL });

adminApi.interceptors.request.use((config) => {
  if (developmentAdminToken) {
    config.headers.set("X-Development-Admin-Token", developmentAdminToken);
  }
  return config;
});

export default adminApi;
