import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import { ProductCardProps } from "@/constants/types";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isLiked = isInWishlist(product._id);
  const hasRating = (product.ratings?.count ?? 0) > 0;

  return (
    <Link href={`/product/${product._id}`} asChild>
      <TouchableOpacity
        activeOpacity={0.9}
        accessibilityRole="button"
        accessibilityLabel={product.name}
        className="w-[48%] mb-4 bg-white rounded-2xl overflow-hidden border border-border"
        onPress={(e) => {
          e.stopPropagation();
        }}
      >
        <View className="relative bg-surface" style={{ aspectRatio: 3 / 4 }}>
          <Image
            source={{ uri: product.images?.[0] ?? "" }}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
            transition={200}
          />

          {/* favorite button */}
          <TouchableOpacity
            activeOpacity={0.8}
            accessibilityRole="button"
            accessibilityLabel={isLiked ? "Remove from wishlist" : "Add to wishlist"}
            className="absolute top-2 right-2 w-9 h-9 bg-white rounded-full items-center justify-center"
            style={{ elevation: 2, shadowColor: "#000", shadowOpacity: 0.12, shadowRadius: 4, shadowOffset: { width: 0, height: 2 } }}
            onPress={(e) => {
              e.stopPropagation();
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              toggleWishlist(product);
            }}
          >
            <Ionicons
              name={isLiked ? "heart" : "heart-outline"}
              size={18}
              color={isLiked ? COLORS.accent : COLORS.primary}
            />
          </TouchableOpacity>

          {product.isFeatured && (
            <View className="absolute top-2 left-2 rounded-full bg-primary py-1 px-2.5">
              <Text className="text-white text-[10px] font-semibold uppercase tracking-wide">
                Featured
              </Text>
            </View>
          )}
        </View>

        <View className="p-3">
          <Text className="text-sm font-medium text-primary" numberOfLines={1}>
            {product.name}
          </Text>

          <View className="flex-row items-center justify-between mt-1.5">
            <View className="flex-row items-baseline">
              <Text className="font-bold text-primary">R{product.price.toFixed(2)}</Text>
              {product.comparePrice ? (
                <Text className="text-xs text-muted line-through ml-1.5">
                  R{product.comparePrice.toFixed(2)}
                </Text>
              ) : null}
            </View>

            {hasRating && (
              <View className="flex-row items-center">
                <Ionicons name="star" size={12} color="#F5B301" />
                <Text className="text-xs text-secondary font-medium ml-1">
                  {product.ratings.average.toFixed(1)}
                </Text>
              </View>
            )}
          </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
}
