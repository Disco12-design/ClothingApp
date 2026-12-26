import type { useRouter } from "expo-router";

type AppRouter = ReturnType<typeof useRouter>;

// Falls back to home when there is no history (e.g. after a reload or deep link).
export const goBack = (router: AppRouter) => {
  if (router.canGoBack()) {
    router.back();
  } else {
    router.replace("/(tabs)");
  }
};
