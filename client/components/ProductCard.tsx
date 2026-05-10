import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import { ProductCardProps } from "@/constants/types";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";
import { useWishlist } from "@/context/WishlistContext";

export default function ProductCard({ product }: ProductCardProps) {
    const{toggleWishlist, isInWishlist} = useWishlist()
    const isLiked = isInWishlist(product._id)
  return (
    <Link href={`/products/${product._id}`} asChild>
      <TouchableOpacity className="w-[48%] mb-4 bg-white rounded-lg overflow-hidden" onPress={(e)=>{
        e.stopPropagation();
      }}>
        <View className="relative h-56">
          <Image source={{ uri: product.images?.[0] ?? '' }} className="w-full h-full" resizeMode="cover" />
          {/*the favorite icon for my app */ }
          <TouchableOpacity className="absolute top-1 right-2  py-2 ml-4 bg-white rounded-full z-5 p-2" onPress={(e)=>{e.stopPropagation(); toggleWishlist(product)}}>
          <Ionicons name={isLiked ? 'heart' : 'heart-outline'} size={20} color={isLiked ? COLORS.accent : COLORS.primary} />
          </TouchableOpacity>

            {/* is Featured top left corner of the page*/}
            {product.isFeatured && (
                <View className="absolute top-2 left-2  rounded bg-black/40 py-1 px-2">
                    <Text  className="text-white text-xs font-bold uppercase">Featured</Text>
                </View>

            )}
        </View>

        {/* product info  bottom of the page also at the bottom of the page */}

        <View className="p-3">
            <View className="flex-row gap-2">
                <Ionicons name="star" size={16} color={'#FFD700'}/>
                <Text className="text-black font-bold text-s right-2">4.6</Text>
                {/*the number of line was used to only show the text in one line */}
                <Text className="text-sm font-medium mb-1" numberOfLines={1}>{product.name}</Text>
            </View>
            <View className="flex-row justify-center ">
              <Text className="font-bold text-gray-600">R{product.price.toFixed(2)}</Text>
            </View>
        </View>
      </TouchableOpacity>
    </Link>
  );
}
