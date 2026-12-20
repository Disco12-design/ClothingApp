import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";

type EmptyStateProps = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
};

export default function EmptyState({
  icon,
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-10">
      <View className="w-24 h-24 rounded-full bg-white items-center justify-center mb-6">
        <Ionicons name={icon} size={40} color={COLORS.muted} />
      </View>
      <Text className="text-xl font-bold text-primary text-center">
        {title}
      </Text>
      <Text className="text-secondary text-center leading-5 mt-2">
        {message}
      </Text>
      <TouchableOpacity
        activeOpacity={0.85}
        accessibilityRole="button"
        onPress={onAction}
        className="bg-primary rounded-full px-8 h-12 items-center justify-center mt-6"
      >
        <Text className="text-white font-semibold">{actionLabel}</Text>
      </TouchableOpacity>
    </View>
  );
}
