import React from "react";
import { Redirect, Tabs } from "expo-router";
import { hasEnteredApp } from "@/lib/session";
import { Ionicons } from "@expo/vector-icons";
import { ColorValue } from "react-native";
import { COLORS } from "@/constants";
import { useCart } from "@/context/CartContext";

type IconName = keyof typeof Ionicons.glyphMap;

const tabIcon =
  (active: IconName, inactive: IconName) =>
  ({ color, focused }: { color: ColorValue; focused: boolean }) => (
    <Ionicons name={focused ? active : inactive} size={24} color={color as string} />
  );

export default function TabLayout() {
  const { itemCount } = useCart();

  if (!hasEnteredApp()) {
    return <Redirect href="/splash" />;
  }

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.muted,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: COLORS.background,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          paddingTop: 6,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: "Home", tabBarIcon: tabIcon("home", "home-outline") }}
      />

      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: tabIcon("bag", "bag-outline"),
          tabBarBadge: itemCount > 0 ? itemCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: COLORS.accent,
            color: COLORS.background,
            fontSize: 10,
          },
        }}
      />

      <Tabs.Screen
        name="favorites"
        options={{ title: "Wishlist", tabBarIcon: tabIcon("heart", "heart-outline") }}
      />

      <Tabs.Screen
        name="profile"
        options={{ title: "Profile", tabBarIcon: tabIcon("person", "person-outline") }}
      />
    </Tabs>
  );
}
