import { View, Text, Image, TouchableOpacity } from "react-native";
import React from "react";
import { CartItemProps } from "@/constants/types";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";

export default function CartItems({
  item,
  onRemove,
  onUpdateQuantity,
}: CartItemProps) {
  const imageUrl = item.product.images?.[0] || '';
  return (
    <View className="flex-row mb-4 rounded-2xl bg-secondary  items-center">
      {/* Image */}
      <View className="w-24 h-24 overflow-hidden mr-3 rounded-xl">
        <Image
          source={{ uri: imageUrl }}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>

      {/* Content */}
      <View className="flex-1">
        {/* Top row */}
        <View className="flex-row justify-between items-start">
          <View className="flex-1 pr-2">
            <Text className="text-white font-semibold text-sm underline">
              {item.product.name}
            </Text>

            <Text className="font-semibold mt-1 text-white/80">
              Size: {item.size}
            </Text>
          </View>

          {/* Remove */}
          <TouchableOpacity
            onPress={onRemove}
            className="w-8 h-8 rounded-full items-center justify-center border border-red-700"
          >
            <Ionicons name="close" size={18} color={COLORS.accent} />
          </TouchableOpacity>
        </View>

        {/* Bottom row */}
        <View className="flex-row items-center mt-3">
          {/* Price on left */}
          <Text className="text-white text-sm font-semibold bg-black/60 px-3 py-1 rounded-full ">
            R{item.product.price.toFixed(2)}
          </Text>

          {/* Quantity pushed ALL the way right */}
          <View className="flex-1 flex-row justify-end items-center">
            <TouchableOpacity
              className="p-1"
              onPress={() => onUpdateQuantity?.(Math.max(1, item.quantity - 1))}
            >
              <Ionicons name="remove" size={18} color={COLORS.primary} />
            </TouchableOpacity>

            <Text className="mx-3 font-semibold text-white">
              {item.quantity}
            </Text>

            <TouchableOpacity
              className="p-1"
              onPress={() => onUpdateQuantity?.(item.quantity + 1)}
            >
              <Ionicons name="add" size={18} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}
