import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "@/components/Header";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants";
import CartItems from "@/components/CartItems";

export default function Cart() {
  const { cartItems, cartTotal, removeFromCart, updateQuantity } = useCart();
  const router = useRouter();
  const shipping = 35.0;
  const total = cartTotal + shipping;

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={["top"]}>
      <Header title="My Cart" showBack />

      {cartItems.length > 0 ? (
        <>
          <ScrollView
            className="flex-1 px-2 mt-3"
            showsVerticalScrollIndicator={false}
          >
            {cartItems.map((item, index) => (
              <CartItems
                key={`${item.id}-${item.size}`}
                item={item}
                onRemove={() => removeFromCart(item.id, item.size)}
                onUpdateQuantity={(q) => updateQuantity(item.id, q, item.size)}
              />
            ))}
          </ScrollView>

          <View className="p-4 bg-white rounded-t-3xl shadow-sm">
            {/*subtotal*/}
            <View className="flex-row justify-between mb-2">
              <Text className="text-secondary text-xl">Subtotal</Text>
              <Text className="text-xl font-bold">R{cartTotal.toFixed(2)}</Text>
            </View>

            {/*shopping*/}
            <View className="flex-row justify-between mb-2">
              <Text className="text-secondary text-xl">Shipping</Text>
              <Text className="text-xl font-bold">R{shipping.toFixed(2)}</Text>
            </View>
            {/*border*/}
            <View className=" border-b border-dashed mb-4" />
            {/*total*/}
            <View className="flex-row justify-between mb-2">
              <Text className="text-secondary text-xl">Total</Text>
              <Text className="text-xl font-bold">R{total.toFixed(2)}</Text>
            </View>

            <TouchableOpacity
              className="w-full bg-black py-4 items-center justify-center rounded-full"
              onPress={() => router.push("/product/checkout")}
            >
              <Text className="text-white text-xl">Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <View className="flex-1 items-center justify-center ">
          <Text className="text-gray-600 text-xl">Your cart is empty</Text>

          <TouchableOpacity
            className="bg-black  rounded-full flex-row mt-4"
            onPress={() => router.push("/product/shop")}
          >
            <View className="flex-row gap-4  py-2 px-5 justify-center items-center">
              <Ionicons
                name="basket-outline"
                size={24}
                color={COLORS.background}
              />
              <Text className="text-white">Start Shopping</Text>
            </View>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
