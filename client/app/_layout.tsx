// Importing Stack navigation from expo-router
import { Stack } from "expo-router";

// Importing global styles for the whole app
import "@/global.css";

// Importing Cart Context Provider
import { CartProvider } from "@/context/CartContext";

// Importing Wishlist Context Provider
import { WishlistProvider } from "@/context/WishlistContext";

import { GestureHandlerRootView } from "react-native-gesture-handler";
import Toast from "react-native-toast-message";

/*
|--------------------------------------------------------------------------
| RootLayout Component
|--------------------------------------------------------------------------
| This is the main/root layout of the app.
*/

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      
      <CartProvider>
        
        <WishlistProvider>

          <Stack screenOptions={{ headerShown: false }} />
          <Toast />

        </WishlistProvider>

      </CartProvider>

    </GestureHandlerRootView>
  );
}