import { Stack } from "expo-router";
import "@/global.css";

import { ClerkProvider } from "@clerk/expo";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast from "react-native-toast-message";

const clerkPublishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function RootLayout() {
  const app = (
    <GestureHandlerRootView style={{ flex: 1 }}>
        <CartProvider>
          <WishlistProvider>
            <Stack screenOptions={{ headerShown: false }} />
            <Toast />
          </WishlistProvider>
        </CartProvider>
    </GestureHandlerRootView>
  );

  return clerkPublishableKey
    ? <ClerkProvider publishableKey={clerkPublishableKey}>{app}</ClerkProvider>
    : app;
}
