import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { HeaderProps } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "@/constants";
import { useCart } from "@/context/CartContext";
import { goBack } from "@/lib/navigation";

const ICON_BUTTON = "w-10 h-10 rounded-full bg-surface items-center justify-center";

export default function Header({
  title,
  showBack,
  showSearch,
  showCart,
  showMenu,
  showLogo,
}: HeaderProps) {
  const router = useRouter();
  const { itemCount } = useCart();

  return (
    <View className="flex-row items-center px-4 py-2 bg-white">
      {/* left side */}
      <View className="w-24 flex-row items-center">
        {showBack && (
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={() => goBack(router)}
            className={ICON_BUTTON}
          >
            <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showMenu && (
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Open profile"
            onPress={() => router.push("/(tabs)/profile")}
            className={ICON_BUTTON}
          >
            <Ionicons name="menu-outline" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        )}
      </View>

      {/* center */}
      <View className="flex-1 items-center justify-center">
        {showLogo ? (
          <Image
            source={require("@/assets/logo.png")}
            style={{ width: 140, height: 26 }}
            resizeMode="contain"
          />
        ) : title ? (
          <Text
            className="text-lg font-bold text-primary"
            numberOfLines={1}
            accessibilityRole="header"
          >
            {title}
          </Text>
        ) : null}
      </View>

      {/* right side */}
      <View className="w-24 flex-row items-center justify-end gap-2">
        {showSearch && (
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Search"
            className={ICON_BUTTON}
          >
            <Ionicons name="search-outline" size={22} color={COLORS.primary} />
          </TouchableOpacity>
        )}

        {showCart && (
          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel={`Cart, ${itemCount} items`}
            onPress={() => router.push("/(tabs)/cart")}
            className={ICON_BUTTON}
          >
            <Ionicons name="bag-outline" size={22} color={COLORS.primary} />
            {itemCount > 0 && (
              <View className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent items-center justify-center border-2 border-white">
                <Text className="text-[10px] text-white font-bold">
                  {itemCount > 99 ? "99+" : itemCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
