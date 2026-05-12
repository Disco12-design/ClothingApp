import {
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Product } from "@/constants/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { dummyProducts } from "@/assets/assets";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";

export default function ProductDetails() {
  const { width } = Dimensions.get("window");

  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const { addToCart, cartItems, itemCount } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const fetchProduct = async () => {
    setProduct(dummyProducts.find((product) => product._id === id) as any);
    setLoading(false);
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);
  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center">
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center">
        <Text>Product not found</Text>
      </SafeAreaView>
    );
  }

  const isLiked = isInWishlist(product._id);
  const handleAddToCart = () => {
    if(!selectedSize){
      Toast.show({type:'info', text1: 'No size selected', text2:'Please select size'})
      return;
    }

    addToCart(product, selectedSize)
  }
  return (
    <View className="flex-1 bg-white">
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Product Images */}
        <View className="relative h-[450px] bg-gray-600 mb-6">
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={(e) => {
              const slide = Math.ceil(
                e.nativeEvent.contentOffset.x /
                  e.nativeEvent.layoutMeasurement.width,
              );

              setActiveImageIndex(slide);
            }}
          >
            {product.images?.map((img, index) => (
              <Image
                key={index}
                source={{ uri: img }}
                style={{ width: width, height: 450 }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          {/* Top Buttons */}
          <View className="absolute top-10 left-4 right-6 flex-row justify-between z-10">
            {/* Back Button */}
            <TouchableOpacity
              className="bg-black/40 rounded-full w-10 h-10 justify-center items-center"
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color={COLORS.background} />
            </TouchableOpacity>

            {/* Wishlist Button */}
            <TouchableOpacity
              className="bg-black/40 rounded-full w-10 h-10 justify-center items-center"
              onPress={() => toggleWishlist(product)}
            >
              <Ionicons
                name={isLiked ? "heart" : "heart-outline"}
                size={24}
                color={isLiked ? COLORS.accent : COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Dots Indicator */}
          <View className="absolute bottom-5 w-full flex-row justify-center items-center gap-2">
            {product.images?.map((_, index) => (
              <View
                key={index}
                className={`h-3 rounded-full ${
                  index === activeImageIndex
                    ? "w-6 bg-primary"
                    : "w-3 bg-gray-300"
                }`}
              />
            ))}
          </View>
        </View>
        <View className="bg-black/40 py-4 px-4  flex-row justify-between items-center">
          <Text className="text-white text-xl font-bold">{product.name}</Text>
          <View className="flex-row  mr-6 items-start bg-white/20 rounded-full px-1 ">
          <View className="flex-row mr-6 items-start bg-white/20 rounded-full px-1">            <Text className="text-sm  font-semibold ml-1">(4.6)</Text>
          </View>
        </View>
        </View>

        {/*price*/}

        <View className="px-4 bg-black/40 mb-4">          <Text className="text-xl font-bold">R{product.price.toFixed(2)}</Text>
        </View>

        {/*size*/}
        <View className="flex-row px-4 bg-black/40 py-2 gap-4 ">
          {product.sizes && product.sizes.length > 0}
          <>
            <View className="bg-white/20 rounded-full items-center justify-center">
              <Text className="text-xl font-semibold px-2 text-white ">
                size
              </Text>
            </View>
            <View className="flex-row gap-2">
              {product.sizes?.map((size) => (
                <TouchableOpacity
                  key={size}
                  onPress={() => setSelectedSize(size)}
                  className={`w-12 h-12 rounded-full items-center justify-center  ${
                    selectedSize === size
                      ? "bg-primary border-gray-500"
                      : "bg-white border-gray-300"
                  }`}
                >
                  <Text
                    className={`font-semibold ${
                      selectedSize === size ? "text-white" : "text-black"
                    }`}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}

            </View>
          </>
        </View>

        {/* description*/}

              <Text className="py-3 px-4 font-bold text-xl">Description</Text>
              <Text className="px-4 text-secondary leading-6 mb-4">{product.description}</Text>
      </ScrollView>

      {/*add to cart section */}

      <View className="absolute bottom-1 right-0 left-0 p-4 border-t border-gray-600 flex-row  items-center">
              {/*add to cart section*/}
          <TouchableOpacity onPress={handleAddToCart} className=" flex-row w-4/5 bg-black items-center justify-center rounded-full py-4">
           <Ionicons name="bag" size={20} color={COLORS.background} />
           <Text className="text-background py-2 left-5 text-base ml-2">Add to Cart</Text>
           </TouchableOpacity>
              {/*the total cart section */}
      <TouchableOpacity onPress={()=> router.push('/(tabs)/cart')} className=" flex-row w-1/5 justify-center relative">
           <Ionicons name="cart-outline" size={25} color={COLORS.primary} />
           <View className="absolute  -top-4  right-3 size-5 bg-red-600 min-w-5 justify-center items-center rounded-full px-1  z-10">
           <Text className="text-white  text-xs font-medium">{itemCount}</Text>
           </View>
           </TouchableOpacity>
       
      </View>
    </View>
  );
}
