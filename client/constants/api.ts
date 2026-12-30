import { Platform } from "react-native";

export const API_URL = process.env.EXPO_PUBLIC_API_URL || Platform.select({
  android: "http://10.0.2.2:3000/api",
  ios: "http://10.0.0.109:3000/api",
  default: "http://localhost:3000/api",
})!;

export const developmentAdminToken = process.env.EXPO_PUBLIC_DEV_ADMIN_TOKEN;
