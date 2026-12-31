import { developmentAdminToken } from "@/constants/api";

export function getApiAuthHeaders(sessionToken?: string | null) {
  const headers: Record<string, string> = {};

  if (sessionToken) headers.Authorization = `Bearer ${sessionToken}`;
  if (developmentAdminToken) headers["X-Development-Admin-Token"] = developmentAdminToken;

  return headers;
}
