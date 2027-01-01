import {
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import React, { useEffect, useState } from "react";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams, useRouter } from "expo-router";
import { goBack } from "@/lib/navigation";
import { Product } from "@/constants/types";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { getProduct } from "@/lib/products";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { COLORS } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";

const IMAGE_HEIGHT = 440;
const FLOATING_BUTTON =
  "bg-white rounded-full w-10 h-10 justify-center items-center";
const FLOATING_SHADOW = {
  elevation: 3,
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowRadius: 4,
  shadowOffset: { width: 0, height: 2 },
};

export default function ProductDetails() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const { addToCart, cartItems, itemCount } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const fetchProduct = async () => {
    setLoading(true);
    setQuantity(1);
    setSelectedSize(null);
    try {
      if (typeof id === "string") setProduct(await getProduct(id));
      else setProduct(null);
    } catch (error: any) {
      setProduct(null);
      Toast.show({
        type: "error",
        text1: "Could not load product",
        text2: error.response?.data?.message || error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color={COLORS.primary} />
      </SafeAreaView>
    );
  }

  if (!product) {
    return (
      <SafeAreaView className="flex-1 justify-center items-center bg-white">
        <Text className="text-primary">Product not found</Text>
      </SafeAreaView>
    );
  }

  const isLiked = isInWishlist(product._id);
  const hasSizes = !!product.sizes && product.sizes.length > 0;
  const hasRating = (product.ratings?.count ?? 0) > 0;
  const outOfStock = product.stock === 0;
  const images = product.images ?? [];
  const cartSize = selectedSize ?? "One size";
  const existingQuantity =
    cartItems.find(
      (item) => item.productId === product._id && item.size === cartSize,
    )?.quantity ?? 0;
  const maxAddable = Math.max(0, product.stock - existingQuantity);

  const handleAddToCart = () => {
    if (hasSizes && !selectedSize) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      Toast.show({
        type: "info",
        text1: "No size selected",
        text2: "Please select a size",
      });
      return;
    }
    if (maxAddable === 0) {
      Toast.show({
        type: "info",
        text1: "No more stock available",
        text2: "This item is already in your cart up to its stock limit.",
      });
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const quantityToAdd = Math.min(quantity, maxAddable);
    setQuantity(quantityToAdd);
    void addToCart(product, cartSize, quantityToAdd);
    Toast.show({
      type: "success",
      text1: `Added ${quantityToAdd} to cart`,
      text2: product.name,
    });
  };

  return (
    <View className="flex-1 bg-white">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 110 + insets.bottom }}
      >
        {/* Product Images */}
        <View className="relative bg-surface" style={{ height: IMAGE_HEIGHT }}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            onScroll={(e) => {
              setActiveImageIndex(
                Math.round(
                  e.nativeEvent.contentOffset.x /
                    e.nativeEvent.layoutMeasurement.width,
                ),
              );
            }}
          >
            {images.map((img, index) => (
              <Image
                key={index}
                source={{ uri: img }}
                style={{ width, height: IMAGE_HEIGHT }}
                contentFit="cover"
                transition={200}
              />
            ))}
          </ScrollView>

          {/* Floating buttons */}
          <View
            className="absolute left-4 right-4 flex-row justify-between"
            style={{ top: insets.top + 8 }}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              className={FLOATING_BUTTON}
              style={FLOATING_SHADOW}
              onPress={() => goBack(router)}
            >
              <Ionicons name="arrow-back" size={22} color={COLORS.primary} />
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.8}
              accessibilityRole="button"
              accessibilityLabel={
                isLiked ? "Remove from wishlist" : "Add to wishlist"
              }
              className={FLOATING_BUTTON}
              style={FLOATING_SHADOW}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                toggleWishlist(product);
              }}
            >
              <Ionicons
                name={isLiked ? "heart" : "heart-outline"}
                size={22}
                color={isLiked ? COLORS.accent : COLORS.primary}
              />
            </TouchableOpacity>
          </View>

          {/* Image counter */}
          {images.length > 1 && (
            <View className="absolute bottom-10 right-4 bg-black/60 rounded-full px-3 py-1">
              <Text className="text-white text-xs font-semibold">
                {activeImageIndex + 1}/{images.length}
              </Text>
            </View>
          )}
        </View>

        {/* Details sheet overlapping the image */}
        <View className="-mt-6 bg-white rounded-t-3xl px-5 pt-6">
          <View className="flex-row justify-between items-start">
            <Text className="flex-1 pr-3 text-2xl font-bold text-primary">
              {product.name}
            </Text>
            {hasRating && (
              <View className="flex-row items-center bg-surface rounded-full px-2.5 py-1 mt-1">
                <Ionicons name="star" size={14} color="#F5B301" />
                <Text className="text-sm font-semibold text-primary ml-1">
                  {product.ratings.average.toFixed(1)}
                </Text>
              </View>
            )}
          </View>

          <View className="flex-row items-baseline mt-2">
            <Text className="text-2xl font-bold text-primary">
              R{product.price.toFixed(2)}
            </Text>
            {product.comparePrice ? (
              <Text className="text-base text-muted line-through ml-2">
                R{product.comparePrice.toFixed(2)}
              </Text>
            ) : null}
          </View>

          {hasRating && (
            <Text className="text-secondary text-sm mt-1">
              {product.ratings.count} reviews
            </Text>
          )}

          {outOfStock ? (
            <Text className="text-error text-sm font-medium mt-2">
              Out of stock
            </Text>
          ) : product.stock <= 5 ? (
            <Text className="text-accent text-sm font-medium mt-2">
              Only {product.stock} left
            </Text>
          ) : null}

          {/* Sizes */}
          {hasSizes && (
            <View className="mt-6">
              <Text className="text-base font-bold text-primary mb-3">
                Select size
              </Text>
              <View className="flex-row flex-wrap gap-3">
                {product.sizes!.map((size) => {
                  const selected = selectedSize === size;
                  return (
                    <TouchableOpacity
                      key={size}
                      activeOpacity={0.8}
                      accessibilityRole="button"
                      accessibilityState={{ selected }}
                      onPress={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-12 px-3 rounded-xl items-center justify-center border ${
                        selected
                          ? "bg-primary border-primary"
                          : "bg-white border-border"
                      }`}
                    >
                      <Text
                        className={`font-semibold ${selected ? "text-white" : "text-primary"}`}
                      >
                        {size}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {/* Description */}
          <Text className="text-base font-bold text-primary mt-6 mb-2">
            Description
          </Text>
          <Text className="text-secondary leading-6">
            {product.description}
          </Text>
        </View>
      </ScrollView>

      {/* Sticky bottom bar */}
      <View
        className="absolute bottom-0 left-0 right-0 bg-white border-t border-border flex-row items-center px-4 pt-3"
        style={{ paddingBottom: insets.bottom + 12 }}
      >
        <View className="h-14 flex-row items-center rounded-full bg-surface px-2 mr-3">
          <TouchableOpacity
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Decrease quantity"
            accessibilityState={{ disabled: quantity <= 1 }}
            disabled={quantity <= 1}
            onPress={() => setQuantity((current) => Math.max(1, current - 1))}
            className="w-10 h-10 items-center justify-center"
          >
            <Ionicons
              name="remove-circle"
              size={30}
              color={quantity <= 1 ? COLORS.muted : COLORS.primary}
            />
          </TouchableOpacity>
          <Text className="min-w-[28px] text-center text-xl font-bold text-primary">
            {quantity}
          </Text>
          <TouchableOpacity
            activeOpacity={0.75}
            accessibilityRole="button"
            accessibilityLabel="Increase quantity"
            accessibilityState={{ disabled: quantity >= maxAddable }}
            disabled={quantity >= maxAddable}
            onPress={() =>
              setQuantity((current) => Math.min(maxAddable, current + 1))
            }
            className="w-10 h-10 items-center justify-center"
          >
            <Ionicons
              name="add-circle"
              size={30}
              color={quantity >= maxAddable ? COLORS.muted : COLORS.primary}
            />
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          activeOpacity={0.85}
          accessibilityRole="button"
          disabled={outOfStock || maxAddable === 0}
          onPress={handleAddToCart}
          className={`flex-1 flex-row h-14 items-center justify-center rounded-full ${
            outOfStock ? "bg-muted" : "bg-primary"
          }`}
        >
          <Ionicons name="bag-outline" size={20} color={COLORS.background} />
          <Text className="text-white text-base font-semibold ml-2">
            {outOfStock
              ? "Out of stock"
              : maxAddable === 0
                ? "Already in cart"
                : "Add to cart"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel={`Open cart, ${itemCount} items`}
          onPress={() => router.push("/(tabs)/cart")}
          className="w-14 h-14 ml-3 rounded-full bg-surface items-center justify-center"
        >
          <Ionicons name="cart-outline" size={24} color={COLORS.primary} />
          {itemCount > 0 && (
            <View className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-accent items-center justify-center border-2 border-white">
              <Text className="text-white text-[10px] font-bold">
                {itemCount}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
