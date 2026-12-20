import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import { CartItemProps } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";

export default function CartItems({
  item,
  onRemove,
  onChangeQuantity,
}: CartItemProps) {
  const imageUrl = item.product.images?.[0] || "";

  return (
    <View className="flex-row mb-3 p-3 rounded-2xl bg-white border border-border">
      {/* Image */}
      <View className="w-24 h-28 overflow-hidden rounded-xl bg-surface">
        <Image
          source={{ uri: imageUrl }}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
          transition={200}
        />
      </View>

      {/* Content */}
      <View className="flex-1 ml-3 justify-between">
        <View className="flex-row justify-between items-start">
          <View className="flex-1 pr-2">
            <Text className="text-primary font-semibold text-sm" numberOfLines={2}>
              {item.product.name}
            </Text>
            <Text className="text-secondary text-xs mt-1">Size: {item.size}</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityLabel="Remove item"
            hitSlop={8}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              onRemove?.();
            }}
          >
            <Ionicons name="trash-outline" size={20} color={COLORS.muted} />
          </TouchableOpacity>
        </View>

        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-primary text-base font-bold">
              R{(item.product.price * item.quantity).toFixed(2)}
            </Text>
            <Text className="text-secondary text-xs mt-0.5">
              {item.quantity} × R{item.product.price.toFixed(2)}
            </Text>
          </View>

          {/* Quantity stepper */}
          <View className="flex-row items-center border border-border rounded-full">
            <TouchableOpacity
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Decrease quantity"
              className="w-10 h-10 items-center justify-center"
              onPress={() => onChangeQuantity?.(-1)}
            >
              <Ionicons name="remove" size={18} color={COLORS.primary} />
            </TouchableOpacity>

            <Text className="min-w-[24px] text-center font-semibold text-primary">
              {item.quantity}
            </Text>

            <TouchableOpacity
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel="Increase quantity"
              className="w-10 h-10 items-center justify-center"
              onPress={() => onChangeQuantity?.(1)}
            >
              <Ionicons name="add" size={18} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
